"use strict";(()=>{var ta=`
*{box-sizing:border-box;margin:0;padding:0}
/* Palettes (design-system.md, Soft round 2): Slate is the default; Violet,
   Sand and Ink are picked in Settings. Each palette sets only the surface,
   text and accent colours below, so every rule reads the same tokens.
   Selection and hover are washes mixed from the accent, so they follow it. */
/* The html:has twin of each rule paints the page behind #fe to match. */
#fe[data-theme="light"],html:has(#fe[data-theme="light"]){
  --bg:#eef3f5;--s1:#ffffff;--s2:#eaf0f2;--s3:#dde6ea;
  --bd:#dbe4e8;--bd2:#c5d2d8;--tx:#17232a;--mt:#4f6370;--dm:#6b7f8a;
  --ac:#0b7a76;--tx-on-ac:#ffffff;--dir:#5d717c;
  --shade:rgb(110 119 129 / .10);--shade2:rgb(110 119 129 / .18);
  --hover:color-mix(in srgb,var(--tx) 5%,transparent);--on:color-mix(in srgb,var(--ac) 14%,transparent);
  --card:var(--s1);--side:color-mix(in srgb,var(--s1),var(--bg) 45%);
  --nc-red:#d92d2d;--nc-orange:#d9730d;--nc-yellow:#b58900;--nc-green:#2b8a3e;--nc-teal:#0c8f78;--nc-blue:#1971c2;--nc-purple:#7048e8;--nc-pink:#c2255c;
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
   button floating over content), outline, solid.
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
  line-height:1;white-space:nowrap;text-decoration:none;cursor:pointer;box-sizing:border-box;
  transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease),border-color var(--t-fast) var(--ease),opacity var(--t-fast) var(--ease)}
.btn[hidden]{display:none}
.btn[data-size="xs"]{--btn-h:var(--ctl-xs);--btn-ic:10px;padding:0 var(--sp-2);font-size:var(--type-micro)}
.btn[data-size="sm"]{--btn-h:var(--ctl-sm);--btn-ic:12px;padding:0 var(--sp-3);font-size:var(--type-small)}
.btn[data-size="lg"]{--btn-h:var(--ctl-lg);--btn-ic:16px;padding:0 var(--sp-5)}
.btn[data-icon]{width:var(--btn-h);padding:0;border-radius:var(--r-full)}
.btn[data-shape="pill"]{padding:0 var(--sp-5);border-radius:var(--r-full)}
.btn svg{flex:none;width:var(--btn-ic,14px);height:var(--btn-ic,14px)}
.btn[data-variant="shade"],.btn[data-shade]{background:var(--shade)}
.btn[data-variant="surface"]{background:var(--s1);border-color:var(--bd)}
.btn[data-variant="outline"]{border-color:var(--bd2)}
.btn[data-variant="outline"][data-tone="accent"]{border-color:color-mix(in srgb,var(--ac) 45%,transparent)}
.btn[data-variant="solid"]{background:var(--ac);color:var(--tx-on-ac)}
.btn[data-tone="accent"]{color:var(--ac)}
.btn:not(:disabled):not([aria-disabled="true"]):hover{color:var(--tx);background:var(--hover)}
.btn:not(:disabled):not([aria-disabled="true"]):is([data-variant="shade"],[data-shade]):hover{background:var(--shade2)}
.btn:not(:disabled):not([aria-disabled="true"])[data-variant="surface"]:hover{background:var(--s3)}
.btn:not(:disabled):not([aria-disabled="true"])[data-variant="outline"]:hover{border-color:var(--mt)}
.btn:not(:disabled):not([aria-disabled="true"])[data-variant="solid"]:hover{background:var(--ac);color:var(--tx-on-ac);filter:brightness(1.1)}
.btn:not(:disabled):not([aria-disabled="true"])[data-tone="danger"]:hover{color:var(--tone-danger)}
.btn[data-variant="solid"][data-tone="danger"],.btn:not(:disabled):not([aria-disabled="true"])[data-variant="solid"][data-tone="danger"]:hover{background:var(--tone-danger);color:var(--tx-on-ac)}
.btn.kb{color:var(--tx);background:var(--hover)}
.btn.on,.btn.active,.btn[aria-pressed="true"],.btn[aria-expanded="true"],.btn:has(> input:checked){color:var(--ac);background:var(--on)}
.btn[data-variant="outline"]:is(.on,.active,[aria-pressed="true"],:has(> input:checked)){border-color:color-mix(in srgb,var(--ac) 45%,transparent)}
/* A toggle can wrap a native check box, laid invisibly over the whole button. */
.btn:has(> input){position:relative}
.btn > input[type="checkbox"]{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
.btn:has(> input:focus-visible){outline:2px solid var(--ac);outline-offset:1px}
.btn[data-mono]{font-family:var(--mono)}
.btn:not(:disabled):not([data-variant="solid"]):active{background:var(--s3)}
.btn[data-variant="solid"]:not(:disabled):active{filter:brightness(.95)}
.btn:disabled,.btn[aria-disabled="true"]{opacity:.45;cursor:default}
.btn:focus-visible{outline:2px solid var(--ac);outline-offset:1px}
.btn[aria-busy="true"]{position:relative;cursor:progress;color:transparent}
.btn[aria-busy="true"] > *{visibility:hidden}
.btn[aria-busy="true"]::after{content:'';position:absolute;width:var(--btn-ic,14px);height:var(--btn-ic,14px);border:2px solid var(--mt);border-right-color:transparent;border-radius:var(--r-full);animation:fe-spin var(--t-slow) linear infinite}
.btn[data-done],.btn[data-done]:not(:disabled):not([aria-disabled="true"]):hover{color:var(--tone-ok)}
/* Toolbar, the one bar (docs/system/toolbar.md). Class bar. A bar along a
   page or panel is 40px with 12px sides; its controls are md. data-inset: a
   toolbar inside content (a code block, a comment, a lens) keeps the gap
   but takes its size from its place. Controls sit 4px apart; a bar-sep
   between groups makes 12px. */
.bar{display:flex;align-items:center;gap:var(--sp-2);box-sizing:border-box;flex-shrink:0}
.bar:not([data-inset]){min-height:var(--bar-h);padding:var(--sp-2) var(--sp-5)}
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
.row:is(.active,.on,.selected,[aria-selected="true"],[aria-current="page"]),.row:has(> .active){background:var(--on);color:var(--tx)}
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
.sect[data-level="group"]{font-size:var(--type-micro);font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:var(--dm)}
.sect[data-level="panel"]{font-size:var(--type-ui);font-weight:600;color:var(--tx)}
.sect[data-level="page"]{gap:var(--sp-5)}
.sect[data-level="page"] .sect-tx > :first-child{margin:0;font-size:var(--fs-xl);font-weight:650;line-height:1.25;color:var(--tx);letter-spacing:-.01em}
.sect[data-level="page"] .sect-tx > :nth-child(2){margin:0;font-size:var(--fs-md);font-style:normal;font-weight:400;line-height:1.35;color:var(--dm)}
/* Panel: a bounded surface with a head, a scrolling body and an optional
   foot, floating over the page or docked into it. Scrim: the dimmed page
   behind a floating panel. (docs/system/panel.md) */
.panel{display:flex;flex-direction:column;min-width:0;min-height:0;overflow:hidden;outline:none;
  background:var(--card);border:1px solid var(--pop-bd);border-radius:var(--pop-r);box-shadow:var(--pop-sh)}
.panel[data-dock]{border:0;border-radius:0;box-shadow:none}
.scrim{position:absolute;inset:0;background:rgb(var(--ink) / .55);backdrop-filter:blur(2px);animation:fe-fade var(--t-base) var(--ease)}
.panel:not([data-dock]){animation:fe-rise var(--t-base) var(--ease)}
/* Card: a bounded group inside a panel or a page. The place sets padding. */
.card{background:var(--card);border:1px solid var(--bd);border-radius:var(--row-r)}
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
  transition:border-color var(--t-fast) var(--ease)}
.tb[data-size="sm"]{--tb-h:var(--ctl-sm);padding:0 var(--sp-3);font-size:var(--type-small)}
.tb[data-size="lg"]{--tb-h:var(--ctl-lg);padding:0 var(--sp-5)}
textarea.tb{height:auto;min-height:calc(2lh + 2*var(--sp-3) + 2px);max-height:70vh;padding:var(--sp-3) var(--sp-4);line-height:1.45;resize:vertical;field-sizing:content}
/* The grip under a box: the whole strip drags, so it needs no aim. */
textarea:has(+ .fe-grip){resize:none}
.fe-grip{display:block;height:12px;cursor:ns-resize;touch-action:none;background:linear-gradient(var(--bd2),var(--bd2)) center/32px 3px no-repeat;border-radius:var(--r-sm)}
.fe-grip:hover,.fe-grip:active{background-image:linear-gradient(var(--ac),var(--ac));background-color:var(--hover)}
.tb::placeholder{color:var(--dm)}
.tb:hover{border-color:color-mix(in srgb,var(--mt) 60%,var(--bd2))}
.tb:focus{border-color:var(--ac)}
.tb[aria-invalid="true"]{border-color:var(--tone-danger)}
.tb:disabled{opacity:.45;cursor:default}
.tb[data-mono]{font-family:var(--mono)}
/* A search field shows a magnifier at its start. */
.tb[data-lead="search"]{padding-left:var(--sp-8);background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='7'/%3E%3Cpath d='m20 20-3.5-3.5'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:var(--sp-4) 50%}
@keyframes fe-spin{to{transform:rotate(1turn)}}
html,body{height:100%;background:var(--bg);color:var(--tx);
  font:var(--fs-lg)/1.5 var(--font-text);overflow:hidden}
body{opacity:1!important}
#fe{display:flex;flex-direction:column;height:100vh;background:var(--bg);color:var(--tx);font-family:var(--font-text)}
#fe-bar{background:var(--s1);border-bottom:1px solid var(--bd);flex-shrink:0}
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
.fe-crumb.cur{color:var(--tx);font-weight:500}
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
#fe-rail{flex:none;display:flex;align-items:center;gap:var(--sp-1);padding:var(--sp-3) var(--sp-3);border-bottom:1px solid var(--bd);overflow:hidden}
.fe-rail-btn{flex:0 1 auto;min-width:26px;height:var(--ctl-lg);display:flex;align-items:center;justify-content:center;gap:0;padding:0 var(--sp-2);border:0;border-radius:var(--row-r);background:none;color:var(--mt);cursor:pointer;
  font:inherit;position:relative;z-index:1;transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease)}
.fe-rail-btn[hidden]{display:none}
.fe-rail-btn svg{width:16px;height:16px;flex:none}
.fe-rail-btn em{font-style:normal;font-size:var(--fs-md);font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:0;opacity:0}
.fe-rail-btn.on{flex:1 0 auto;gap:var(--sp-3);padding:0 var(--sp-4)}
.fe-rail-btn.on em{max-width:110px;opacity:1}
/* The open lens's highlight. It sits inside its button, so it always fits it;
   a lens switch slides it over from the old button. */
.fe-rail-hl{position:absolute;inset:0;z-index:-1;border-radius:var(--row-r);pointer-events:none;transform-origin:0 0}
.fe-rail-btn.on .fe-rail-hl{background:color-mix(in srgb,var(--ac) 16%,transparent)}
.fe-rail-btn.on:hover .fe-rail-hl{background:color-mix(in srgb,var(--ac) 22%,transparent)}
#fe-rail.tight{gap:0;padding-inline:var(--sp-2)}
#fe-rail.tight .fe-rail-btn:not(.on){flex:1 1 0;min-width:18px;padding:0}
#fe-rail.tight .fe-rail-btn.on{flex:0 0 auto;padding:0 var(--sp-2);gap:var(--sp-2)}
#fe-rail.tighter .fe-rail-btn{flex:1 1 0;min-width:18px;padding:0}
#fe-rail.tighter .fe-rail-btn.on{gap:0}
#fe-rail.tighter .fe-rail-btn em{display:none}
.fe-rail-btn:hover{background:var(--hover);color:var(--tx)}
.fe-rail-btn.on,.fe-rail-btn.on:hover{background:none;color:var(--tx)}
.fe-rail-btn:focus-visible{outline:2px solid var(--ac);outline-offset:1px}
.fe-lens[hidden]{display:none}
.fe-doc-row,.fe-dpl-row{display:flex;align-items:center;gap:var(--sp-4);width:calc(100% - 12px);margin:var(--sp-1) var(--sp-3);padding:var(--sp-3) var(--sp-4);border:0;border-radius:var(--row-r);background:none;color:var(--tx);font:inherit;text-align:left;cursor:pointer}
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
.fe-dpl-arch{flex:none;opacity:0;transition:opacity var(--t-fast) var(--ease)}
.fe-dpl-row:hover .fe-dpl-arch,.fe-dpl-row:focus-visible .fe-dpl-arch{opacity:1}
.fe-dpl-row.unseen{background:color-mix(in srgb,var(--gold) 9%,transparent)}
.fe-dpl-row.unseen .fe-dpl-title{font-weight:600}
.fe-dpl-row .fe-row-ico{position:relative;display:flex}
.fe-dpl-dot{position:absolute;top:calc(var(--sp-1) * -1);right:calc(var(--sp-1) * -1);width:var(--sp-3);height:var(--sp-3);border-radius:50%;background:var(--gold);box-shadow:0 0 0 2px var(--side)}
.fe-row-cm{flex:none}
.fe-home-row{display:flex;align-items:center;gap:var(--sp-4);width:calc(100% - 12px);margin:var(--sp-1) var(--sp-3);padding:var(--sp-3) var(--sp-4);border:0;border-radius:var(--row-r);background:none;color:var(--tx);font:inherit;text-align:left;cursor:pointer}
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
.fe-home-head{padding:var(--sp-5) var(--sp-6) var(--sp-1);font-size:var(--fs-md);font-weight:600;color:var(--tx)}
.fe-home-card{margin:var(--sp-3) var(--sp-3) var(--sp-4);padding:var(--sp-1) 0 var(--sp-2);border:1px solid color-mix(in srgb,var(--ac) 30%,var(--bd));border-radius:var(--r-sm);background:color-mix(in srgb,var(--ac) 5%,var(--s1))}
.fe-home-card[data-tone="calm"]{border-color:var(--bd);background:var(--s1)}
.fe-home-card-h{min-height:var(--ctl-md);padding:0 var(--sp-5)}
.fe-home-card[data-tone="calm"] .fe-home-card-h{color:var(--tone-ok)}
.fe-home-card .fe-home-row{width:calc(100% - 8px);margin:0 var(--sp-2)}
/* Every part of the listing sits in #fe-listing, which adds no box of its own. A page
   that replaces the listing joins this one list; main-surface.ts reads the result. */
#fe-listing{display:contents}
#fe:is(.fe-home-mode,.fe-file-page,.fe-dp-pending,.fe-dp-page) #fe-listing{display:none}
#fe.fe-home-mode #fe-dp,#fe.fe-home-mode #fe-statusbar{display:none}
#fe-home-page{flex:1;min-height:0;overflow:auto;padding:var(--sp-9)}
#fe-home-page[hidden]{display:none}
.fe-hp{max-width:100rem;margin:0 auto;display:flex;flex-direction:column;gap:var(--sp-6)}
/* The head (docs/plan/home-rail.md): the day on the left, actions on the right, the path bar under both. */
.fe-hp-head{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"hello acts" "go go";align-items:center;gap:var(--sp-5) var(--sp-6);padding:var(--sp-6) var(--sp-7);border:1px solid var(--bd);border-radius:var(--r-sm);
  background:radial-gradient(120% 160% at 0% 0%,color-mix(in srgb,var(--ac) 10%,transparent),transparent 55%),var(--s1)}
.fe-hp-hello{grid-area:hello;display:flex;align-items:baseline;flex-wrap:wrap;gap:var(--sp-1) var(--sp-5);min-width:0}
.fe-hp-hello h1{margin:0;font-size:calc(var(--fs-xl) * 1.3);font-weight:650;letter-spacing:-.02em;line-height:1.15;color:var(--tx)}
.fe-hp-date{font-size:var(--fs-md);color:var(--mt)}
.fe-hp-acts{grid-area:acts;display:flex;gap:var(--sp-1)}
.fe-hp-go{grid-area:go;display:flex;align-items:center;gap:var(--sp-2);padding:var(--sp-1) var(--sp-2) var(--sp-1) var(--sp-5);border:1px solid var(--bd2);border-radius:var(--r-sm);background:var(--bg);transition:border-color var(--t-fast) var(--ease),box-shadow var(--t-fast) var(--ease)}
.fe-hp-go:focus-within{border-color:var(--ac);box-shadow:0 0 0 3px color-mix(in srgb,var(--ac) 18%,transparent)}
.fe-hp-go-ico{display:flex;flex:none;color:var(--dm)}
.fe-hp-go-in{flex:1;min-width:0;height:var(--ctl-lg);border:0;background:none;color:var(--tx);font:inherit;font-size:var(--fs-md);font-family:var(--mono);outline:none}
.fe-hp-go-in::placeholder{color:var(--dm);font-family:var(--font-text)}
.fe-hp-go-msg{grid-column:1 / -1;margin:calc(var(--sp-3) * -1) 0 0;font-size:var(--fs-sm);color:var(--tone-warn)}
.fe-hp-go-msg[hidden]{display:none}
/* The numbers: one band of buttons, each going where its count lives. */
.fe-hp-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border:1px solid var(--bd);border-radius:var(--r-sm);overflow:hidden;background:var(--s1)}
@container fe-main (min-width:1100px){.fe-hp-stats{grid-template-columns:repeat(6,minmax(0,1fr))}}
@container fe-main (max-width:480px){.fe-hp-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
.fe-hp-stat{display:flex;align-items:center;gap:var(--sp-4);min-width:0;padding:var(--sp-5);border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;box-shadow:1px 0 0 var(--bd),0 1px 0 var(--bd);transition:background var(--t-fast) var(--ease)}
.fe-hp-stat:hover{background:var(--hover)}
.fe-hp-stat:focus-visible{outline:2px solid var(--ac);outline-offset:-2px}
.fe-hp-stat-tx{flex:1;display:flex;flex-direction:column;min-width:0;line-height:1.25}
.fe-hp-stat b{font-size:calc(var(--fs-xl) * 1.4);font-weight:650;letter-spacing:-.01em;line-height:1.1;color:var(--tx);font-variant-numeric:tabular-nums}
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
  .fe-hp-head{grid-template-columns:minmax(0,1fr);grid-template-areas:"hello" "acts" "go";padding:var(--sp-5)}
  .fe-hp-acts{flex-wrap:wrap}
}
.fe-hp-rail{display:flex;flex-direction:column;gap:var(--sp-6);min-width:0}
/* A card: icon, title and what it holds, a count, and a body that folds away. */
.fe-hp-card{border:1px solid var(--bd);border-radius:var(--r-sm);background:var(--s1);overflow:hidden}
.fe-hp-card-h{display:flex;align-items:center;gap:var(--sp-4);padding:var(--sp-4) var(--sp-5);list-style:none;cursor:pointer;user-select:none}
.fe-hp-card-h::-webkit-details-marker{display:none}
.fe-hp-card-h:hover{background:var(--hover)}
.fe-hp-card-h:focus-visible{outline:2px solid var(--ac);outline-offset:-2px}
.fe-hp-card[open]>.fe-hp-card-h{border-bottom:1px solid var(--bd)}
.fe-hp-card-tx{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.25}
.fe-hp-card-tx b{font-size:var(--fs-md);font-weight:600;color:var(--tx)}
.fe-hp-card-tx span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-sm);color:var(--dm)}
.fe-hp-card-h>.chev{flex:none;color:var(--dm)}
.fe-hp-card-b{padding:var(--sp-2) 0 var(--sp-3)}
.fe-hp-card-b>.fe-home-more{margin:var(--sp-1) var(--sp-4)}
.fe-hp-card .fe-home-row{width:calc(100% - 8px);margin:0 var(--sp-2)}
.fe-hp-calm{display:flex;align-items:center;gap:var(--sp-3);color:var(--tone-ok)}
/* Quick links: a row per place, its actions showing on hover. */
.fe-hp-links{display:flex;flex-direction:column;padding:0 var(--sp-2)}
.fe-hp-link{display:flex;align-items:center;gap:var(--sp-1);min-width:0;border-radius:var(--row-r);transition:background var(--t-fast) var(--ease)}
.fe-hp-link:hover,.fe-hp-link:focus-within{background:var(--hover)}
.fe-hp-link-a{flex:1;display:flex;align-items:center;gap:var(--sp-4);min-width:0;padding:var(--sp-3) var(--sp-4);color:var(--tx);font-size:var(--fs-sm);text-decoration:none;border-radius:var(--row-r)}
.fe-hp-link-a:focus-visible{outline:2px solid var(--ac);outline-offset:-2px}
.fe-hp-link-a svg{flex:none}
.fe-hp-link-tx{flex:1;min-width:0;display:flex;align-items:center;gap:var(--sp-3)}
.fe-hp-link-l{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
/* The name is what you came for: tags give up their room first. */
.fe-hp-link-tags{display:flex;gap:var(--sp-1);flex:0 1000 auto;min-width:0;overflow:hidden}
.fe-hp-link-tags i{flex:none;font-style:normal;font-size:var(--fs-xs);color:var(--mt);padding:0 var(--sp-2);border-radius:var(--r-full);background:var(--s3)}
.fe-hp-link-act{flex:none;margin-right:var(--sp-2);opacity:0;transition:opacity var(--t-fast) var(--ease)}
.fe-hp-link:hover .fe-hp-link-act,.fe-hp-link:focus-within .fe-hp-link-act,.fe-hp-link-act[aria-expanded="true"]{opacity:1}
.fe-hp-edit{display:flex;flex-direction:column;gap:var(--sp-4);width:18rem;padding:var(--sp-5)}
.fe-hp-edit label{display:flex;flex-direction:column;gap:var(--sp-2);font-size:var(--fs-sm);color:var(--mt)}
.fe-hp-edit-acts{display:flex;justify-content:flex-end;gap:var(--sp-2)}
#fe-side-rz{width:10px}
.fe-sec{margin-bottom:var(--sp-2)}
.fe-sec.fe-collapsed>:not(.fe-sh){display:none}
#fe-side .fe-sh{justify-content:flex-start}
/* A hidden sidebar peeks out over the page from the left edge (side-peek.ts). */
#fe-side.peek{position:fixed;left:var(--sp-4);top:calc(var(--bar-h) + var(--sp-4));bottom:var(--sp-4);z-index:var(--z-popover);border:1px solid var(--pop-bd);border-radius:var(--r-sm);box-shadow:var(--pop-sh);animation:fe-lens-in var(--t-fast) var(--ease)}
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

#fe-lens-filter,#fe-docs-q{display:block;width:calc(100% - 12px);margin:var(--sp-1) var(--sp-3) var(--sp-4)}

.fe-pl-label.editing,.fe-pl-tags.editing{outline:1px solid var(--ac);border-radius:3px;background:var(--s2);padding:0 var(--sp-2);cursor:text}
.fe-sv-tag{gap:var(--sp-4);padding:var(--sp-4) var(--sp-5) var(--sp-2)}
.fe-sv-dot{width:9px;height:9px;border-radius:50%;cursor:pointer;flex-shrink:0;box-shadow:0 0 0 1px rgb(var(--ink) / calc(4 / 15));background:var(--dot)}
#fe-lens-filter[hidden],.fe-lens-tags[hidden]{display:none}
.fe-proxy-filter{display:none}
.fe-grp > summary::-webkit-details-marker{display:none}
.fe-grp-n{margin-left:auto;font-weight:500;color:var(--dm)}
.fe-sv-dot:hover{transform:scale(1.25)}
.fe-pl-dots{display:flex;align-items:center;gap:var(--sp-2);margin-left:auto;padding-right:var(--sp-1);flex:none}
.fe-sv-mini{width:6px;height:6px;border-radius:50%;display:inline-block}
.fe-sv-more{font-size:var(--fs-xs);color:var(--dm);line-height:6px}
.fe-pl-tags{display:none;font-size:var(--fs-sm);color:var(--mt);min-width:60px;max-width:110px;white-space:nowrap;overflow:hidden}
.fe-pl-tags.show{display:inline-block}
.fe-tag-btn{opacity:0;flex-shrink:0}
.fe-bm-item:hover .fe-tag-btn{opacity:1}

/* clip, not hidden: focusing a control past the edge must not scroll the pane sideways.
   The pane is a size container so its toolbar wraps by the pane's width, which a
   docked preview can make narrow in a wide window. */
#fe-main{flex:1;display:flex;flex-direction:column;container:fe-main / inline-size;min-width:0}
#fe-toolbar{border-bottom:1px solid var(--bd);flex-shrink:0}
#fe-count{font-size:var(--fs-sm);color:var(--dm);flex:1;white-space:nowrap}
#fe-tb-right{display:flex;align-items:center;gap:var(--sp-2)}
#fe-sg-cur{font-variant-numeric:tabular-nums}
/* One "on" look across the toolbar: the accent tint the chosen view wears. */
/* Detail: a small slider between a big-square and a dense-rows icon, its stop named beside it. */
#fe-density-wrap{display:flex;align-items:center;gap:var(--sp-3);color:var(--dm)}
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
  padding:var(--sp-4) var(--sp-5);background:var(--s1);border-bottom:1px solid var(--bd);flex-shrink:0}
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
thead th{padding:var(--sp-3) var(--sp-5);text-align:left;font-size:var(--fs-sm);font-weight:600;text-transform:uppercase;letter-spacing:.07em;color:var(--dm);border-bottom:1px solid var(--bd);user-select:none;white-space:nowrap;position:relative}
thead th[data-sort]{cursor:pointer}
thead th[data-sort]:hover{color:var(--tx)}
.fe-col-rz{position:absolute;top:0;right:0;width:7px;height:100%}
/* Rendered tables (markdown, CSV/TSV) share the handle; col-resize.ts fixes
   the layout on the first drag so one column moves at a time. */
.fe-md-table th{position:relative}
table.fe-rz-fixed{table-layout:fixed}
.fe-ql-table.fe-rz-fixed th,.fe-ql-table.fe-rz-fixed td{overflow:hidden;text-overflow:ellipsis}
.fe-md-table.fe-rz-fixed td,.fe-md-table.fe-rz-fixed th{overflow-wrap:anywhere}
.si{opacity:.35;font-size:var(--fs-xs)}
th.sorted .si{opacity:1;color:var(--ac)}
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
td.c-sz{text-align:right;white-space:nowrap;color:var(--dm);font-variant-numeric:tabular-nums;font-size:var(--fs-md)}
td.c-dt{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--dm);font-size:var(--fs-md)}
td.c-tp{color:var(--dm);font-size:var(--fs-sm)}
.fe-lnk{display:flex;align-items:center;gap:var(--sp-4);text-decoration:none;color:var(--tx)}
.fe-lnk svg{flex-shrink:0}
.fe-lnk:hover .fe-nm{color:var(--ac);text-decoration:underline}
.fe-nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dir .fe-nm{color:var(--dir)}
.par td.c-nm .fe-nm{color:var(--dm)}
.par:hover .fe-nm{color:var(--mt)}
.dotfile{opacity:.65}
.fe-group-hdr td{padding:var(--sp-2) var(--sp-5);font-size:var(--fs-sm);font-weight:600;
  text-transform:uppercase;letter-spacing:.08em;color:var(--dm);
  background:var(--s2);border-bottom:1px solid var(--bd);border-top:1px solid var(--bd)}
.fe-group-hdr-tile{width:100%;padding:var(--sp-3) var(--sp-2) var(--sp-1);font-size:var(--fs-sm);font-weight:600;
  text-transform:uppercase;letter-spacing:.08em;color:var(--dm)}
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
#fe-status-path{min-width:0;max-width:60%;overflow:hidden;text-overflow:ellipsis;direction:rtl;text-align:left;
  height:var(--ctl-sm);padding:0;border:0;background:none;color:var(--mt);font:inherit;cursor:pointer;
  text-decoration:underline transparent;text-underline-offset:3px;transition:color var(--t-fast) var(--ease),text-decoration-color var(--t-fast) var(--ease)}
#fe-status-path:hover{color:var(--ac);text-decoration-color:currentColor}
#fe-tip{
  position:fixed;pointer-events:none;z-index:var(--z-tip);
  padding:var(--sp-4) var(--sp-5);font-size:var(--fs-md);line-height:1.7;
  max-width:380px;overflow-wrap:anywhere;word-break:break-word;
  opacity:0;
  transition:opacity var(--t-fast) ease-out;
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
::-webkit-scrollbar{width:5px;height:5px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:var(--bd);border-radius:3px}
::-webkit-scrollbar-thumb:hover{background:var(--dm)}
/* Dialog: Settings and Help. A Panel over a Scrim with the title and the
   tabs down the left and one scrolling pane on the right. Every rule for it
   is here, and in the 700px block at the end (docs/system/dialog.md). */
.fe-dlg{position:fixed;inset:0;z-index:var(--z-overlay);display:flex;align-items:center;justify-content:center;container:dlg/inline-size}
/* In the sidebar: the same box fills a pane over the lenses. */
#fe-side-pane{position:absolute;inset:0;display:flex;container:dlg/inline-size;background:var(--side)}
#fe-side-pane[hidden]{display:none}
.fe-dlg-box.panel[data-dock]{width:100%;height:100%;max-height:none}
.fe-dlg-box[data-dock] [id$="-size"]{display:none}
.fe-dlg-box{position:relative;z-index:1;display:grid;grid-template-columns:216px minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);
  width:min(1000px,calc(100vw - 48px));height:min(780px,84vh)}
/* Large and extra large never come out smaller than the panel's own size. */
.fe-dlg-box[data-size="lg"]{width:max(min(1000px,calc(100vw - 48px)),85vw);height:max(min(780px,84vh),90vh)}
#fe-ql-dialog[data-size="lg"]{width:max(min(1100px,calc(100vw - 64px)),85vw);height:max(min(84vh,1000px),90vh)}
.fe-dlg-box[data-size="xl"],#fe-ql-dialog[data-size="xl"]{width:calc(100vw - 32px);height:calc(100vh - var(--ctl-lg))}
.fe-dlg-title b{font-family:var(--font-head)}
.fe-dlg-title{grid-column:1;grid-row:1;padding:18px var(--sp-6) var(--sp-4);align-items:flex-start;background:var(--side);border-right:1px solid var(--bd)}
.fe-dlg-mark{flex:none;width:26px;height:26px;border-radius:var(--row-r);display:grid;place-items:center;background:var(--on);color:var(--ac)}
.fe-dlg-acts{position:absolute;top:14px;right:14px;z-index:var(--z-sticky);display:flex;gap:var(--sp-2)}
.fe-dlg-tabs{grid-column:1;grid-row:2;display:flex;flex-direction:column;gap:var(--sp-1);padding:var(--sp-2) var(--sp-4) var(--sp-5);overflow:auto;background:var(--side);border-right:1px solid var(--bd)}
.fe-dlg-tab{display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-4) var(--sp-4);border:0;border-radius:var(--row-r);background:none;color:var(--mt);
  cursor:pointer;text-align:left;line-height:1;transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease)}
.fe-dlg-tab:hover{background:var(--hover);color:var(--tx)}
.fe-dlg-tab.on{background:var(--on);color:var(--tx)}
.fe-dlg-tab-main{display:flex;align-items:center;gap:var(--row-gap);min-width:0}
.fe-dlg-tab b{font-size:var(--row-fs);font-weight:500;color:inherit}
.fe-dlg-tab i{padding-left:calc(22px + var(--row-gap));font-size:var(--fs-sm);font-style:normal;line-height:1.3;color:var(--dm);opacity:.85}
.fe-dlg-tab.on i{opacity:1}
.fe-dlg-tile{flex:none;display:inline-grid;place-items:center;width:22px;height:var(--ctl-sm);border-radius:var(--r-sm);color:rgb(var(--paper));
  background:linear-gradient(165deg,color-mix(in srgb,var(--tone) 88%,rgb(var(--paper))),color-mix(in srgb,var(--tone) 80%,rgb(var(--ink))));
  box-shadow:inset 0 0 0 .5px rgb(var(--paper) / .2),0 1px 2px rgb(var(--ink) / .22)}
.fe-dlg-tile svg{width:13px;height:13px}
.fe-dlg-tile.lg{width:40px;height:var(--bar-h);border-radius:11px;box-shadow:inset 0 0 0 .5px rgb(var(--paper) / .22),0 4px 12px color-mix(in srgb,var(--tone) 30%,transparent)}
.fe-dlg-tile.lg svg{width:22px;height:var(--ctl-sm)}
.fe-dlg-pane{grid-column:2;grid-row:1/span 2;display:none;min-height:0;padding:var(--sp-7) var(--sp-8) var(--sp-8);overflow:auto;background:var(--side);scroll-padding-top:calc(var(--sp-9) * 3)}
.fe-dlg-pane.on{display:flex;flex-direction:column;gap:var(--sp-6)}
.fe-dlg-pane:has(> .fe-dlg-ph){padding-top:0}
.fe-dlg-ph{position:sticky;top:0;z-index:3;margin:0 -24px;padding:22px 96px 18px var(--sp-8);background:linear-gradient(var(--side) 82%,color-mix(in srgb,var(--side) 0%,transparent))}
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
#fe-ql-dialog{position:relative;z-index:1;width:min(1100px,calc(100vw - 64px));height:min(84vh,1000px);max-width:calc(100vw - 16px);max-height:calc(100vh - 16px)}
#fe-ql-rz{position:absolute;right:0;bottom:0;width:16px;height:16px;z-index:2}
#fe-ql-rz-side{display:none;position:absolute;left:-3px;top:0;width:8px;height:100%;z-index:2}
#fe-qlook.side #fe-ql-bg,#fe-qlook.side #fe-ql-rz,#fe-qlook.side #fe-ql-size{display:none}
#fe-qlook.side #fe-ql-rz-side{display:block}
#fe-qlook.side #fe-ql-dialog{width:100%;height:100%;max-width:none;max-height:none}
#fe-tabbar{display:flex;align-items:stretch;border-bottom:1px solid var(--bd);flex-shrink:0;min-height:34px}
/* The strip takes only the room its tabs need, so + and the path button sit
   right after the last tab; past the bar's width the tabs scroll and the
   buttons stay in view. */
#fe-tabs{display:flex;align-items:stretch;gap:var(--sp-2);padding:var(--sp-3) var(--sp-2) 0 var(--sp-3);flex:0 1 auto;min-width:0;overflow-x:auto;scrollbar-width:none}
#fe-tabs-end{display:flex;align-items:center;gap:var(--sp-1);padding:var(--sp-2) var(--sp-4) 0 var(--sp-1);flex:none}
#fe-goto{position:fixed;width:min(460px,calc(100vw - 16px));padding:var(--sp-4);border-radius:var(--pop-r);
  background:var(--pop-bg);border:1px solid var(--pop-bd);box-shadow:var(--pop-sh);backdrop-filter:var(--pop-blur);-webkit-backdrop-filter:var(--pop-blur)}
#fe-goto input{width:100%}

.fe-goto-msg{margin:var(--sp-3) var(--sp-1) 0;font-size:var(--fs-sm);color:var(--dm)}
#fe-tabs::-webkit-scrollbar{display:none}
/* The list of every tab: icon, name, and the digit that jumps to it. */
.fe-tab-menu .fe-ctx-item span:not(.fe-ctx-key){flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-tab-menu kbd{font:500 var(--fs-xs) var(--mono);color:var(--dm);padding-left:var(--sp-5)}
/* A pinned tab is its icon, kept at the left edge while the strip scrolls; strip.ts sets its left. */
.fe-tab.pinned,.fe-tab.pinned.on{padding:var(--sp-2) var(--sp-3);min-width:0;flex:none;position:sticky;z-index:1;box-shadow:var(--sp-2) 0 0 var(--side)}
/* The strip's own colour fills the gaps around pinned tabs, so tabs scrolling under them never show in a gap. */
.fe-tab.pinned:first-child{box-shadow:var(--sp-2) 0 0 var(--side),calc(-1 * var(--sp-3)) 0 0 var(--side)}
/* After the last pinned tab, a divider: the tabs scrolling under it read as their own, never as part of the pinned one. */
.fe-tab.pinned.pin-end::after{content:'';position:absolute;top:-1px;bottom:0;left:calc(100% + var(--sp-2));width:var(--sp-8);border-left:1px solid var(--bd2);background:linear-gradient(90deg,var(--side) 40%,transparent);pointer-events:none}
.fe-tab.pinned .fe-tab-lbl,.fe-tab.pinned .fe-tab-more{display:none}
/* Home sits before the tabs as a bare icon. It never looks selected: being on
   Home is what having no tab open looks like. */
#fe-tab-home{flex:none;display:flex;align-items:center;justify-content:center;width:calc(var(--ctl-md) + var(--sp-1));height:var(--ctl-md);margin:var(--sp-3) var(--sp-2) 0 var(--sp-3);position:relative;border-radius:var(--r-xs);color:var(--mt);text-decoration:none;transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease)}
#fe-tab-home:hover{background:var(--s3);color:var(--tx)}
#fe-tab-home:focus-visible{outline:2px solid var(--mt);outline-offset:-2px}
#fe-tab-home[hidden]{display:none}
#fe-tab-home::after{content:'';position:absolute;top:var(--sp-2);bottom:var(--sp-2);right:calc(var(--sp-2) * -1);border-right:1px solid var(--bd2)}
#fe-tabs.is-empty{padding-top:var(--sp-2)}
.fe-tab{display:flex;align-items:center;gap:var(--sp-3);padding:var(--sp-2) var(--sp-4) var(--sp-2) var(--sp-4);min-height:29px;font-size:var(--fs-md);color:var(--mt);text-decoration:none;
  background:var(--s2);border:1px solid var(--bd);border-bottom:none;border-radius:7px 7px 0 0;white-space:nowrap;max-width:200px;min-width:112px;flex:0 1 auto;position:relative;top:1px;
  transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease)}
.fe-tab:hover{background:var(--s3);color:var(--tx)}
.fe-tab.temp{background:none;border-color:transparent}
.fe-tab.temp.on{background:var(--bg);border-color:var(--bd);color:var(--mt)}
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
#fe-fp-bar{border-bottom:1px solid var(--bd);flex-shrink:0;flex-wrap:wrap}
/* Contents and Comments float over the page as a translucent card, shown and
   hidden by the two buttons right of find. The text keeps clear of the card. */
#fe-fp{display:flex;flex:1;min-height:0;position:relative}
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
.fe-fp-panes{display:inline-flex;gap:var(--sp-1);flex:none}
#fe-fp-bar .fe-fp-panes button[hidden]{display:none}
#fe-fp-cm{position:relative}
#fe-fp-cm-n:empty{display:none}
#fe-fp-cm-n{position:absolute;top:-3px;right:-4px;min-width:14px;padding:0 var(--sp-2);border-radius:var(--r-full);background:var(--ac);color:var(--tx-on-ac);font-size:var(--fs-xs);line-height:14px;text-align:center}
/* Comment threads: a quote, then each comment with who and when, then chips. */
#fe-cm{flex:1;min-height:0;display:flex;flex-direction:column;position:relative}
.fe-cm-top{flex:none;display:flex;align-items:center;gap:var(--sp-2);padding:0 var(--sp-4) var(--sp-4)}
.fe-cm-list{flex:1;min-height:0;overflow-y:auto;padding:var(--sp-1) var(--sp-4) var(--sp-5)}
#fe-cm[hidden]{display:none}
.fe-cm-filters{flex:1;display:flex;gap:var(--sp-1);padding:var(--sp-1);border-radius:10px;background:var(--bg);border:1px solid var(--bd)}
.fe-cm-filters button{flex:1;border:0;background:none;border-radius:var(--row-r);padding:var(--sp-2) var(--sp-2);font-size:var(--fs-sm);color:var(--mt);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:var(--sp-2);white-space:nowrap}
.fe-cm-filters button svg{width:11px;height:11px;opacity:.75}
.fe-cm-fn{color:var(--dm)}
.fe-cm-ib{flex:none}

.fe-cm-filters button.on{background:var(--card);color:var(--tx);box-shadow:0 1px 2px rgb(var(--ink) / .18)}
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
.fe-cm-peek{position:fixed;top:0;left:0;z-index:var(--z-popover);width:max-content;max-width:320px;background:var(--s2);color:var(--tx);border:1px solid var(--bd);
  box-shadow:0 4px 14px rgb(var(--ink) / .4);border-radius:var(--row-r);padding:var(--sp-3) var(--sp-4);font-size:var(--fs-md);line-height:1.4;cursor:pointer;animation:fe-fade var(--t-base) var(--ease)}
.fe-cm-peek[hidden]{display:none}
.fe-cm-peek:hover{border-color:var(--bd2)}
.fe-cm-peek-tx{white-space:pre-line;margin-top:var(--sp-1)}
.fe-cm-peek-more{margin-top:var(--sp-2);color:var(--mt);font-size:var(--fs-sm)}
.fe-md [data-cm]{position:relative}
.fe-md [data-cm]::after{content:attr(data-cm);position:absolute;top:2px;right:-30px;min-width:20px;height:var(--ctl-xs);padding:0 var(--sp-2);border-radius:9px 9px 9px 2px;
  background:color-mix(in srgb,var(--ac) 22%,var(--card));color:var(--tx);font-size:var(--fs-xs);font-weight:600;line-height:18px;text-align:center;cursor:pointer}
/* Find in file, at the right end of the file bar. */
#fe-ff{display:inline-flex;align-items:center;gap:var(--sp-2);height:var(--ctl-md);padding:0 var(--sp-2) 0 var(--sp-4);border:1px solid var(--bd);border-radius:var(--row-r);
  background:color-mix(in srgb,var(--tx) 3%,var(--card));color:var(--dm);transition:border-color var(--t-fast) var(--ease),background var(--t-fast) var(--ease)}
#fe-ff:focus-within{border-color:color-mix(in srgb,var(--ac) 60%,var(--bd));background:var(--card)}
#fe-ff[hidden]{display:none}
#fe-ff-q{width:150px;border:0;outline:0;background:none;color:var(--tx);font:inherit;font-size:var(--fs-md)}
#fe-ff-n{flex:none;width:7.5ch;text-align:right;font-size:var(--fs-sm);color:var(--dm);white-space:nowrap;font-variant-numeric:tabular-nums}
#fe-ff-n.none{color:var(--mt);font-style:italic}
#fe-ff-n.part{text-decoration:underline dotted;text-underline-offset:3px;cursor:help}
mark.fe-ff-hit{background:color-mix(in srgb,var(--gold) 35%,transparent);color:inherit;border-radius:2px}
mark.fe-ff-hit.on{background:var(--gold);color:var(--tx-on-gold)}
#fe-page{flex:1;min-width:0;overflow:auto;font-size:var(--fs-md);transition:--cm-hov var(--t-base) var(--ease)}
#fe-page .fe-md{overflow-wrap:break-word;max-width:none;margin:0;padding:28px 48px 80px;font-size:var(--fs-xl);line-height:var(--rd-lh,1.65)}
#fe.fe-column-xl #fe-page .fe-md{max-width:150ch;margin:0 auto}
#fe.fe-column-lg #fe-page .fe-md{max-width:130ch;margin:0 auto}
#fe.fe-column-md #fe-page .fe-md{max-width:80ch;margin:0 auto}
#fe-page .fe-md blockquote > .fe-md{padding:0;margin:0;max-width:none}
.fe-md-alert{--al:#4493f8;border-left:3px solid var(--al);padding:.6em 1em;border-radius:var(--r-xs);background:color-mix(in srgb,var(--al) 9%,transparent)}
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
#fe-allow{position:fixed;width:340px;padding:var(--sp-5);animation:fe-pop var(--t-base) var(--ease)}
#fe-allow p{color:var(--mt);font-size:var(--fs-md);margin:var(--sp-3) 0 var(--sp-5);line-height:1.5}
#fe-allow code{font:var(--fs-md) var(--mono);background:var(--s2);padding:var(--sp-1) var(--sp-2);border-radius:var(--r-xs);overflow-wrap:anywhere}
.fe-allow-title{display:flex;align-items:center;gap:var(--sp-4);font-weight:600}
.fe-allow-acts{display:flex;gap:var(--sp-3);justify-content:flex-end}
#fe-allow.fe-allow-note{border-color:color-mix(in srgb,var(--nc-red) 50%,var(--bd2))}
#fe-fp-edit.busy{opacity:.6;cursor:progress}
@keyframes fe-pop{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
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
#fe-ed-bar,#fe-fe-bar{border-bottom:1px solid var(--bd);background:var(--s2);flex-shrink:0;flex-wrap:wrap}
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
.fe-nt-label{flex:none;display:flex;min-width:0;white-space:nowrap;overflow:hidden;line-height:1.3}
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
#fe-ql-hdr{border-bottom:1px solid var(--bd);flex-shrink:0}
#fe-ql-icon svg{display:block}
/* Docked, the header keeps its name readable and its close button inside the panel: buttons go icon-only. */
#fe-qlook.side #fe-ql-hdr > button > span,#fe-qlook.side #fe-ql-hdr > a:not(#fe-ql-name) > span{display:none}

/* Docked, the header's labelled buttons lose their labels and become icon circles. */
#fe-qlook.side #fe-ql-hdr > *{flex-shrink:0}
#fe-qlook.side #fe-ql-name,#fe-qlook.side #fe-ql-meta{flex-shrink:1;min-width:0}
#fe-qlook.side #fe-ed-bar > button > span{display:none}
#fe-qlook.side .fe-ed-hint{display:none}
#fe-ql-name:hover{color:var(--ac);text-decoration:underline}
#fe-ql-meta{font-size:var(--fs-sm);color:var(--dm);flex:1;white-space:nowrap;min-width:0;overflow:hidden;text-overflow:ellipsis}
#fe-ql-name{font-weight:600;font-size:var(--fs-lg);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:inherit;text-decoration:none;min-width:0;flex-shrink:1}
#fe-ql-main{flex:1;min-height:0;display:flex}
#fe-ql-body{flex:1;min-width:0;overflow:auto;font-size:var(--fs-md);outline:none}
/* The folder's files beside a floating preview; docked or in the gallery, the folder is in view already. */
#fe-ql-files{flex:none;width:clamp(170px,22%,250px);overflow-y:auto;padding:var(--sp-3);border-right:1px solid var(--bd);background:var(--s2)}
#fe-ql-files[hidden],#fe-qlook:is(.side,.gal,.slim) #fe-ql-files,#fe-qlook:is(.side,.gal,.slim) #fe-ql-list,#fe-qlook:is(.side,.gal) #fe-ql-step,#fe-ql-step[hidden],#fe-ql-list[hidden]{display:none}
#fe-ql-files .row{width:100%;border:0;background:none;font:inherit;font-size:var(--fs-md);text-align:left;cursor:pointer;border-radius:var(--r-sm)}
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
.fe-ql-imgbar{border-bottom:1px solid var(--bd);background:var(--s2);flex-shrink:0;flex-wrap:wrap}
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
.fe-md h1{font-size:1.75em;padding-bottom:.3em;border-bottom:1px solid var(--bd)}
.fe-md h2{font-size:1.4em;padding-bottom:.3em;border-bottom:1px solid var(--bd)}
.fe-md h3{font-size:1.15em}
.fe-md h4,.fe-md h5,.fe-md h6{font-size:1em}
.fe-md h5,.fe-md h6{color:var(--mt)}
.fe-md ul,.fe-md ol{padding-left:1.6em}
.fe-md li{margin:0}
.fe-md li+li{margin-top:.35em}
.fe-md li>p{margin:0}
.fe-md li>p+p,.fe-md li>p+ul,.fe-md li>p+ol,.fe-md li>ul,.fe-md li>ol,.fe-md li>.fe-md-code,.fe-md li>.fe-md-pre{margin:.35em 0 0}
.fe-md li::marker{color:var(--mt)}
.fe-md code{background:var(--s2);border:0;padding:.12em .4em;border-radius:var(--r-xs);font-family:var(--mono);font-size:.86em}
.fe-md a code{color:inherit}
.fe-md-code-bar{justify-content:space-between;padding:var(--sp-2) var(--sp-3) 0 var(--sp-5);background:none}
.fe-md-lang{font:600 var(--fs-sm)/1 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--dm)}
.fe-md-pre{background:var(--s1);border:1px solid var(--bd);border-radius:var(--r-sm);padding:.75em 1em;
  overflow-x:auto;font-family:var(--mono);font-size:.86em;line-height:1.55;white-space:pre;color:var(--tx)}
.fe-md-code .fe-md-pre{border:none;border-radius:0;margin:0;padding-top:.4em;background:none}
.fe-md-code{border:1px solid var(--bd);border-radius:var(--row-r);overflow:hidden;background:color-mix(in srgb,var(--s1),rgb(var(--ink)) 6%)}
.fe-md-lines{counter-reset:ln;padding-left:.2em}
.fe-md-l{display:block;width:max-content;min-width:100%;box-sizing:border-box;padding-right:1em;border-radius:3px;counter-increment:ln}
.fe-md-l::before{content:counter(ln);display:inline-block;width:2.2em;margin-right:1em;text-align:right;color:var(--dm);opacity:.6;user-select:none}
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
.fe-md-fm{display:grid;grid-template-columns:max-content 1fr;gap:var(--sp-2) var(--sp-5);padding:var(--sp-4) var(--sp-5);background:var(--s1);border:1px solid var(--bd);border-radius:var(--r-sm);font-size:var(--fs-md)}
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
.fe-tabs-bar{position:sticky;top:0;z-index:3;display:flex;gap:var(--sp-1);margin:var(--sp-5) 0 var(--sp-6);padding:var(--sp-2) 0;overflow-x:auto;scrollbar-width:none;background:var(--card);border-bottom:1px solid var(--bd)}
.fe-tabs-b{flex:none;max-width:260px;height:var(--ctl-md);padding:0 var(--sp-4);border:0;border-radius:var(--r-sm);background:none;color:var(--mt);font:500 var(--fs-md) var(--font-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer;
  transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease)}
.fe-tabs-b:hover{color:var(--tx);background:var(--hover)}
.fe-tabs-b[aria-selected="true"]{color:var(--ac);background:var(--on)}
.fe-tabs-b:focus-visible{outline:2px solid var(--ac);outline-offset:-2px}
[data-tabs-all] .fe-tabs-b[aria-selected="true"]{color:var(--mt);background:none}
.fe-tabs-foot{display:flex;justify-content:space-between;gap:var(--sp-5);margin-top:var(--sp-8);padding-top:var(--sp-5);border-top:1px solid var(--bd)}
.fe-tabs-foot .btn{min-width:0;max-width:48%}
.fe-tabs-foot .btn span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
[data-tabs-all] .fe-tabs-foot{display:none}
#fe-toc a.tab{font-weight:600;color:var(--tx)}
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
.fe-dir-sum .fe-seg{--seg-h:var(--ctl-sm);padding:1px;gap:1px;border:1px solid var(--bd);border-radius:var(--r-full);background:var(--s1)}
.fe-dir-sum .fe-seg-b{min-width:30px;padding:0 var(--sp-3);border-radius:var(--r-full);color:var(--mt)}
.fe-dir-sum .fe-seg-b svg{width:14px;height:14px}
.fe-dir-sum .fe-seg-b[aria-checked="true"]{background:color-mix(in srgb,var(--ac) 22%,transparent);color:var(--tx)}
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
.fe-md-table{border-collapse:separate;border-spacing:0;margin:0;font-size:.93em;border:1px solid var(--bd);border-radius:var(--r-sm);overflow:hidden}
.fe-md-table th,.fe-md-table td{border:0;border-bottom:1px solid var(--bd);padding:.55em .9em;text-align:left;vertical-align:top}
.fe-md-table tbody tr:last-child td{border-bottom:0}
.fe-md-table thead{position:static;background:none}
.fe-md-table thead th{background:color-mix(in srgb,var(--s1),var(--tx) 5%);font-weight:600;font-size:inherit;letter-spacing:0;text-transform:none;color:var(--tx);
  white-space:normal;user-select:text;padding:.55em .9em}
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
  #fe-page .fe-md{padding:var(--sp-7) 18px 60px}
}
@container fe-main (max-width:720px){
  #fe-toolbar{flex-wrap:wrap}
  #fe-count{flex-basis:100%}
  #fe-tb-right{width:100%;flex-wrap:wrap;justify-content:flex-start}
}
/* Soft (design-system.md): the sidebar, the main pane and a docked preview
   float as cards on the page background; rows are 36px with no lines, and
   selection is a wash with rounded ends, never a ring. The sidebar's resize
   handle is the 10px gutter between cards and shows a thin line on hover. */
#fe-body{display:flex;flex:1;overflow:hidden;padding:var(--sp-4);background:var(--bg)}
#fe-side,#fe-main,#fe-qlook.side{border:1px solid var(--bd);border-radius:var(--pop-r);overflow:hidden}
/* The page is the lightest surface, the sidebar one step below it, and the
   page background the deepest; bars inside the page share its colour and are
   set apart by a hairline, not a grey band. */
#fe-side{position:relative;width:272px;flex-shrink:0;border-right:1px solid var(--bd);display:flex;flex-direction:column;min-height:0;overflow:hidden;background:var(--side)}
#fe-main,#fe-toolbar,#fe-fp-bar,#fe-statusbar,thead{background:var(--card)}
#fe-tabbar,#fe-tabs{background:var(--side)}
.fe-tab.on{color:var(--tx);background:var(--card);min-width:140px;flex-shrink:0}
#fe-table{width:100%;table-layout:fixed;border-collapse:separate;border-spacing:0}
#fe-table tbody tr{border-bottom:0}
#fe-table tbody tr:hover{background:none}
#fe-table tbody tr:hover td{background:var(--hover)}
#fe-table tbody tr.selected td{background:var(--on)}
#fe-table tbody td{height:36px}
/* Row height per detail level; it wins over Compact, which only sets level 3. */
#fe[data-density="1"] #fe-table tbody td{height:52px}
#fe[data-density="2"] #fe-table tbody td{height:44px}
#fe[data-density="4"] #fe-table tbody td{height:var(--ctl-md)}
#fe[data-density="5"] #fe-table tbody td{height:23px}
#fe-table tbody td:first-child{border-radius:var(--row-r) 0 0 var(--row-r)}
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
:root{--bg:#0f1316;--s1:#151b1f;--s2:#1c2328;--s3:#253039;--bd:#243038;--bd2:#34434d;--tx:#e7eef1;--mt:#a3b2ba;--dm:#7f9099;--ac:#3cc6c0;--tx-on-ac:#0f1316;--dir:#a3b2ba;--shade:rgb(139 148 158 / .14);--shade2:rgb(139 148 158 / .24);--gold:#d29922;--green:#3fb950;--hover:color-mix(in srgb,var(--tx) 6%,transparent);--on:color-mix(in srgb,var(--ac) 18%,transparent);--r-sm:6px;--card:color-mix(in srgb,var(--s1),var(--s2) 62%);--side:var(--s1);--t-fast:120ms;--t-base:180ms;--t-slow:260ms;--ease:cubic-bezier(.2,.8,.2,1);--mono:'SF Mono',Menlo,Consolas,monospace;--font-text:-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;--font-head:var(--font-text);--nc-red:#ff6b6b;--nc-orange:#ffa94d;--nc-yellow:#ffd43b;--nc-green:#51cf66;--nc-teal:#38d9a9;--nc-blue:#4dabf7;--nc-purple:#b197fc;--nc-pink:#f783ac;--fs-xs:calc(10px * var(--ui-text-scale,1));--fs-sm:calc(11px * var(--ui-text-scale,1));--fs-md:calc(12px * var(--ui-text-scale,1));--fs-lg:calc(13px * var(--ui-text-scale,1));--fs-xl:calc(15px * var(--ui-text-scale,1));--row-h:32px;--row-r:8px;--row-px:10px;--row-gap:var(--sp-4);--row-ic:16px;--row-fs:var(--fs-lg);--pop-r:12px;--pop-pad:6px;--pop-bg:color-mix(in srgb,var(--card) 90%,transparent);--pop-bd:var(--bd2);--pop-sh:0 12px 32px rgb(var(--ink) / .34),0 1px 3px rgb(var(--ink) / .2);--pop-blur:blur(16px) saturate(1.2)}
#fe[data-theme="light"],html:has(#fe[data-theme="light"]){--pop-bg:color-mix(in srgb,var(--card) 94%,transparent);--pop-bd:var(--bd);
  --syn-str:#0a7d33;--syn-kw:#cf222e;--syn-type:#1b7c83;--syn-builtin:#953800;--syn-lit:#8250df;--syn-num:#9a6700;--syn-var:#8250df;
  --syn-deco:#9a6700;--syn-fn:#8250df;--syn-regex:#116329;--syn-key:#0550ae;--syn-section:#8250df;--syn-add:#1a7f37;--syn-del:#cf222e;
  --pop-sh:0 10px 28px rgb(16 24 32 / .12),0 1px 3px rgb(16 24 32 / .08)}
/* The component system's scales (docs/plan/component-system.md, sections 4
   and 5). Declared on #fe too, so tokens built from palette colours pick up
   the light theme's values rather than the root's. */
:root,#fe{
  --sp-1:2px;--sp-2:4px;--sp-3:6px;--sp-4:8px;--sp-5:12px;--sp-6:16px;--sp-7:20px;--sp-8:24px;--sp-9:32px;
  --ctl-xs:18px;--ctl-sm:22px;--ctl-md:28px;--ctl-lg:32px;--bar-h:40px;
  --r-xs:4px;--r-full:999px;
  --z-sticky:5;--z-panel:30;--z-popover:300;--z-overlay:400;--z-command:500;--z-toast:600;--z-tip:700;--z-step:10;
  --t-flash:1s;--t-pulse:1.6s;--t-off:1ms;
  /* Shadow and scrim ink, plain white, and a few fixed colours: the danger red, text on gold, the theme thumbnails. */
  --ink:0 0 0;--paper:255 255 255;--danger:#f85149;--tx-on-gold:#0d1117;--thumb-dark:#1c2328;--thumb-dark-2:#131a1e;--thumb-light:#f4f6f8;--thumb-light-2:#e2e7eb;
  /* Syntax colours; the light theme sets its own below. */
  --syn-str:#7ee787;--syn-kw:#ff7b72;--syn-type:#56d4dd;--syn-builtin:#ffa657;--syn-lit:#a5d6ff;--syn-num:#f2cc60;--syn-var:#d2a8ff;
  --syn-deco:#e2b340;--syn-fn:#d2a8ff;--syn-regex:#a5d6a7;--syn-key:#79c0ff;--syn-section:#d2a8ff;--syn-add:#3fb950;--syn-del:#f85149;
  --tone-ok:var(--nc-green);--tone-warn:var(--nc-orange);--tone-danger:var(--nc-red);--tone-info:var(--nc-blue);
  --type-micro:var(--fs-sm);--type-small:var(--fs-md);--type-ui:var(--fs-lg);--type-ui-strong:var(--fs-lg);--type-title:var(--fs-xl)}
/* While a page boots nothing eases in: the first frames show it settled (main.ts drops data-booting two frames in). */
#fe[data-booting]{--t-fast:0ms;--t-base:0ms;--t-slow:0ms}
.fe-si,.fe-bm-item,.fe-dd-item,.fe-ctx-item{min-height:var(--row-h);margin:0 var(--sp-3);padding:0 var(--row-px);gap:var(--row-gap);
  border-radius:var(--row-r);font-size:var(--row-fs);transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease)}
.fe-dd-item,.fe-ctx-item{margin:0}
button.fe-si{border:0;background:none;font:inherit;text-align:left;cursor:pointer;width:auto;display:flex}
.fe-si > svg,.fe-si-link > svg,.fe-dd-item > svg,.fe-ctx-item > svg{width:var(--row-ic);height:var(--row-ic);flex:none}
.fe-sl{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:1;font-size:var(--row-fs)}
.fe-si-link{display:flex;align-items:center;flex:1;color:inherit;text-decoration:none;min-width:0;transition:color var(--t-fast);padding:0;gap:var(--row-gap);min-height:var(--row-h)}
.fe-nt-item .fe-si-link{padding-left:var(--sp-5);padding:var(--sp-3) 0}
.fe-pl-item .fe-drag-h,.fe-nt-item .fe-drag-h{position:absolute;left:-7px;top:0;bottom:0;padding:0;width:8px;justify-content:center}

/* A note row's actions float over the end of the title on a solid fade, so
   nothing moves under the pointer on hover. In a narrow sidebar only delete
   shows; colour and open-in-tab stay in the right-click menu. */
.fe-nt-item .fe-nt-acts{position:absolute;top:50%;transform:translateY(-50%);display:flex;align-items:center;opacity:0;pointer-events:none;transition:opacity var(--t-fast);right:4px;border-radius:0 var(--row-r) var(--row-r) 0;padding-left:var(--sp-5);--fade:var(--hover);background:linear-gradient(to right,transparent,var(--fade) 14px),linear-gradient(to right,transparent,var(--side) 14px)}
.fe-nt-item:has(> .fe-si-link.active) .fe-nt-acts{--fade:var(--on)}
.fe-nt-item:has(.editing) .fe-nt-acts{display:none}

#fe-lenses{flex:1;min-width:0;overflow-y:auto;padding:var(--sp-3) 0;container:lens/inline-size}
@container lens (max-width:200px){.fe-nt-props,.fe-nt-tab{display:none}}
/* A tag group is a plain section: one header row (chevron, colour, name,
   count) at the row inset, and its rows exactly like every other row. */
.fe-grp{margin:var(--sp-3) 0 0;padding:0;background:none;border-radius:0}
.fe-grp:not([open]){padding-bottom:0;padding:0}
.fe-grp .fe-bm-item{margin:0 var(--sp-3)}
.fe-grp > summary{list-style:none;cursor:pointer;min-height:var(--ctl-md);margin:0 var(--sp-3);padding:0 var(--row-px);border-radius:var(--row-r);gap:var(--sp-4);font-size:var(--fs-sm);letter-spacing:.06em;transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease)}
.fe-grp > summary:hover{background:var(--hover);color:var(--tx)}
.fe-grp > summary svg{width:12px;height:12px;opacity:.8}
.fe-sh{padding:var(--sp-4) var(--sp-6) var(--sp-2)}
.fe-hint{font-size:var(--fs-md);color:var(--dm);font-style:italic;line-height:1.7;padding:var(--sp-3) var(--sp-6)}
.fe-lens-tags{display:flex;flex-wrap:wrap;gap:var(--sp-2);padding:0 var(--sp-3) var(--sp-4)}
.fe-nt-marks{display:flex;flex-wrap:wrap;gap:var(--sp-2);margin-top:2px}.fe-nt-mark{display:inline-flex;align-items:center;gap:var(--sp-1);font-size:var(--fs-xs);color:var(--dm)}.fe-nt-mark svg{width:11px;height:11px;flex:none}.fe-nt-mark.rem.missed{color:var(--gold)}.fe-nt-mark.agent{color:var(--nc-purple)}
.fe-chip-rem.missed,.fe-chip-exp.expired{color:var(--gold)}.fe-chip-url-t{max-width:22ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-tc{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:var(--sp-1) var(--sp-5);padding:var(--sp-2) var(--sp-6) var(--sp-4)}.fe-tc-row{display:flex;align-items:center;gap:var(--sp-3);min-width:0}.fe-tc-row .tb{flex:1;min-width:0}.fe-tc-n{flex:none;width:56px;text-align:right;color:var(--dm);font-size:var(--fs-sm);white-space:nowrap}.fe-tc-sw{display:inline-flex;align-items:center;justify-content:center;width:var(--ctl-md);height:var(--ctl-md);padding:0;border:0;background:none;border-radius:var(--r-sm);cursor:pointer}.fe-tc-sw:hover{background:var(--hover)}.fe-tc-sw i{width:14px;height:14px;border-radius:50%;background:var(--dot);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--tx) 25%,transparent)}
.fe-exp-presets{display:flex;gap:var(--sp-2);flex-wrap:wrap}.fe-rem{min-width:240px}.fe-rem-form{display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-2)}.fe-rem-acts{display:flex;gap:var(--sp-2);margin-top:var(--sp-2)}
.fe-hp-wait.faded{opacity:.55}.fe-hp-wait[data-kind="reminder"] .fe-hp-link-tags i{color:var(--gold)}
.fe-clash-btn{color:var(--gold);flex:none}.fe-pl-item.fe-clash .fe-pl-label{color:var(--gold)}.fe-clash-menu{display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-2)}
.fe-where{padding:0 var(--sp-3) var(--sp-3);font-size:var(--fs-sm);color:var(--dm);line-height:1.35}.fe-where[hidden]{display:none}.fe-where[data-state="unreachable"],.fe-where[data-state="trouble"]{color:var(--gold)}.fe-where .btn{margin-left:var(--sp-2)}
/* Saved and Notes: the lens's own buttons, icon only, left of one search
   box that carries a Names/Deep switch; the tag chips scroll in a row below. */
.fe-lens-tools{padding:var(--sp-1) var(--sp-3) var(--sp-4)}
.fe-lens-ib{flex:none}

a.fe-lens-ib:not([href]){opacity:.45;pointer-events:none}
.fe-lens-box{position:relative;flex:1;min-width:0;margin-left:var(--sp-2)}
.fe-lens-box #fe-lens-filter{width:100%;margin:0;padding-right:64px}
.fe-lens-depth{position:absolute;right:4px;top:50%;transform:translateY(-50%)}
#fe-lens-tags,#fe-lens-colours{flex-wrap:wrap}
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
  background:var(--pop-bg);box-shadow:var(--pop-sh);backdrop-filter:var(--pop-blur);-webkit-backdrop-filter:var(--pop-blur);font-size:var(--fs-sm);color:var(--mt);line-height:1.45;animation:fe-rise var(--t-fast) var(--ease)}
#fe-sv-card[hidden]{display:none}
#fe-sv-card b{color:var(--tx);font-size:var(--fs-md);font-weight:600;overflow-wrap:anywhere}
.fe-svc-path{overflow-wrap:anywhere}
.fe-svc-tags{display:flex;flex-wrap:wrap;gap:var(--sp-2);padding-top:var(--sp-1)}
.fe-svc-hint{color:var(--dm);font-size:var(--fs-xs)}
/* A note row: a colour bar and tinted icon for a coloured note, the title with
   its tags as small chips beneath, and the pin in the end slot until hover. */
.fe-nt-item.coloured::before{content:'';position:absolute;left:0;top:7px;bottom:7px;width:3px;border-radius:2px;background:var(--c)}
.fe-nt-item.coloured .fe-si-link > svg{color:var(--c);opacity:1}
.fe-nt-item.two .fe-si-link{align-items:flex-start}
.fe-nt-item.two .fe-si-link > svg{margin-top:var(--sp-1)}
#fe-lens-notes.trashing .fe-lens-box,#fe-lens-notes.trashing #fe-lens-tags,#fe-lens-notes.trashing #fe-lens-colours{display:none}
.fe-nt-trashed .fe-si-link{padding:var(--sp-3) 0;align-items:flex-start;cursor:default}
.fe-nt-trashed .fe-si-link>svg{margin-top:var(--sp-1)}
.fe-nt-when{font-size:var(--fs-sm);color:var(--dm);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fe-nt-trashed .fe-nt-restore,.fe-nt-trashed .fe-nt-purge{flex:none}
.fe-nt-trashed .fe-nt-when{white-space:normal}
.fe-nt-main{display:flex;flex-direction:column;min-width:0;flex:1 1 0;gap:var(--sp-2)}
.fe-nt-tags{font-size:var(--fs-sm);color:var(--mt);display:flex;gap:var(--sp-2);flex-wrap:nowrap;overflow:hidden}
.fe-nt-tag{display:inline-flex;align-items:center;gap:var(--sp-2);height:17px;padding:0 var(--sp-3);border:1px solid var(--bd2);border-radius:var(--r-full);font-size:var(--fs-xs);color:var(--mt);white-space:nowrap;flex:none}
.fe-nt-tag i{width:6px;height:6px;border-radius:50%;flex:none;background:var(--dot)}
.fe-nt-item .fe-nt-pin{display:inline-flex;margin-left:auto;padding-right:var(--sp-2);color:var(--gold);flex:none}
.fe-nt-item .fe-nt-pin svg{width:12px;height:12px;opacity:1}
.fe-nt-item:hover .fe-nt-pin,.fe-nt-item:focus-within .fe-nt-pin{visibility:hidden}

.fe-nt-grp{gap:var(--sp-4);width:calc(100% - 12px);height:26px;margin:var(--sp-4) var(--sp-3) var(--sp-1);padding:0 var(--row-px);border:0;border-radius:var(--row-r);background:none;cursor:pointer;
  font-family:inherit;text-align:left}
.fe-nt-grp:first-child{margin-top:0}
.fe-nt-grp:hover{background:var(--hover);color:var(--tx)}
.fe-nt-grp .fe-grp-n{letter-spacing:0}
.fe-nt-grp-pin{display:inline-flex;color:var(--gold)}
.fe-nt-grp-pin svg{width:12px;height:12px}
/* Where a dragged note would land: a line above or below a row, a ring on a group header. Drawn as shadows so nothing moves. */
.fe-nt-item.drop-before{box-shadow:inset 0 2px 0 var(--ac)}
.fe-nt-item.drop-after{box-shadow:inset 0 -2px 0 var(--ac)}
.fe-nt-grp.drop-in,.fe-nt-pinzone.drop-in{box-shadow:inset 0 0 0 1px var(--ac);color:var(--tx)}
.fe-nt-pinzone{display:flex;align-items:center;gap:var(--sp-2);height:var(--ctl-md);margin:0 var(--sp-3) var(--sp-2);padding:0 var(--row-px);border:1px dashed var(--bd2);border-radius:var(--row-r);color:var(--dm);font-size:var(--fs-sm);animation:fe-rise var(--t-fast) var(--ease)}
#fe-crumb-menu,#fe-ctx,.fe-ctx,.fe-pmenu,#fe-tip,#fe-hint,#fe-allow,.fe-bug,#fe-toc-rail,#fe-toast{
  background:var(--pop-bg);border:1px solid var(--pop-bd);box-shadow:var(--pop-sh);
  backdrop-filter:var(--pop-blur);-webkit-backdrop-filter:var(--pop-blur);color:var(--tx)}
#fe-crumb-menu,#fe-ctx,.fe-ctx,.fe-pmenu,#fe-tip,#fe-allow,.fe-bug,#fe-toc-rail{border-radius:var(--pop-r)}
#fe-crumb-menu,#fe-ctx,.fe-ctx{padding:var(--pop-pad)}
#fe-hint{position:fixed;top:0;left:0;z-index:var(--z-popover);max-width:320px;pointer-events:none;background:var(--s2);color:var(--tx);border:1px solid var(--bd);box-shadow:0 4px 14px rgb(var(--ink) / .4);font-size:var(--fs-md);line-height:1.4;white-space:pre-line;opacity:0;transition:opacity var(--t-fast) ease-out;border-radius:var(--row-r);padding:var(--sp-2) var(--sp-4)}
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
@keyframes fe-lens-in{from{opacity:0;transform:translateX(-6px)}to{opacity:1;transform:none}}
@keyframes fe-dock-in{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:none}}
#fe-crumb-menu,#fe-ctx,.fe-ctx,.fe-pmenu{animation:fe-rise var(--t-fast) var(--ease);transform-origin:top left}
.fe-lens.entering{animation:fe-lens-in var(--t-base) var(--ease)}
#fe-qlook.side{position:relative;inset:auto;z-index:1;flex:none;width:420px;max-width:80vw;border-left:1px solid var(--bd);align-items:stretch;justify-content:stretch;margin-left:var(--sp-4);animation:fe-dock-in var(--t-base) var(--ease)}
.fe-sh-collapse svg{transition:transform var(--t-fast) var(--ease)}
/* Settings and Help read as a page: the title across the top, the sections
   listed on the left the way the sidebar lists lenses, the pane on the right.
   In Settings each row names the setting, says what it changes and keeps its
   control on the right; rows sit in cards by subject. */
.fe-set-h{justify-content:space-between;min-height:var(--bar-h);padding:var(--sp-4) var(--sp-6) var(--sp-2)}
.fe-set{display:flex;align-items:center;gap:var(--sp-6);min-height:52px;padding:var(--sp-4) var(--sp-6);border-top:1px solid color-mix(in srgb,var(--bd) 70%,transparent)}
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
  background:var(--s3);cursor:pointer;transition:background var(--t-fast) var(--ease)}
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
.fe-tl-form{display:flex;flex-direction:column;gap:var(--sp-3);margin:var(--sp-1) var(--sp-3) var(--sp-4)}
.fe-tl-input{width:100%;resize:vertical}

.fe-tl-opts{display:flex;gap:var(--sp-5);padding:0 var(--sp-2)}
.fe-srch-hit{align-items:flex-start;padding-top:var(--sp-3);padding-bottom:var(--sp-3)}
.fe-srch-hit > svg{margin-top:var(--sp-1)}
.fe-srch-tx{display:flex;flex-direction:column;gap:var(--sp-1);min-width:0;flex:1}
.fe-srch-snip{font-size:var(--fs-md);color:var(--dm);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fe-srch-snip mark{background:color-mix(in srgb,var(--ac) 28%,transparent);color:var(--tx);border-radius:3px;padding:0 var(--sp-1)}
/* Ask: a top row (model chip, new chat, history), the chat, and a composer
   pinned to the bottom of the lens. */
#fe-lens-ask:not([hidden]){display:flex;flex-direction:column;min-height:100%}
#fe-ask{flex:1;display:flex;flex-direction:column}
.fe-ask-top{position:relative;display:flex;align-items:center;gap:var(--sp-1);margin:0 var(--sp-3) var(--sp-3) var(--sp-5)}
.fe-ask-id{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:1px}
#fe-side .fe-ask-top{flex-wrap:wrap;row-gap:0}
#fe-side .fe-ask-id{display:contents}
#fe-side :is(.fe-ask-title,.fe-ask-id > .fe-ask-rename){flex:1;min-width:0}
#fe-side .fe-ask-model{order:9;flex:1 1 100%}
.fe-ask-title{max-width:100%;padding:0;border:0;background:none;color:var(--tx);font:inherit;font-size:var(--fs-md);font-weight:600;line-height:1.35;text-align:left;cursor:text;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-ask-title:disabled{cursor:default;color:var(--mt);font-weight:500}
.fe-ask-title:not(:disabled):hover{color:var(--ac)}
.fe-ask-title[hidden]{display:none}
.fe-ask-rename{width:100%;min-width:0;height:var(--ctl-sm)}
/* The model under the title: a small grey line that is still the picker. */
.fe-ask-model{display:inline-flex;align-items:center;gap:var(--sp-2);min-width:0;max-width:100%;font-size:var(--fs-xs);color:var(--dm)}
.fe-ask-model > .fe-dd{min-width:0}
.fe-ask-model .fe-dd-btn{min-width:0;height:18px;gap:var(--sp-1);padding:0;border:0;background:none;color:inherit;font-size:inherit}
.fe-ask-model .fe-dd-btn:hover{color:var(--tx)}
.fe-ask-model .fe-dd-btn > svg{width:10px;height:10px}
.fe-ask-cloud{display:inline-flex;align-items:center;gap:3px;flex:none;color:var(--gold)}
.fe-ask-cloud[hidden]{display:none}
.fe-ask-cloud svg{flex:none}
.fe-ask-model .dot,.fe-ask-status .dot{width:7px;height:7px;border-radius:50%;flex:none;background:var(--dm)}
.dot.ready{background:var(--green)}
.dot.cold{background:var(--gold)}
.dot.down,.dot.unavailable{background:var(--nc-red)}
.fe-ask-ib{position:relative;flex:none}

.fe-ask-n{position:absolute;top:1px;right:0}
.fe-ask-status{display:flex;align-items:center;gap:var(--sp-3);margin:0 var(--sp-6) var(--sp-4);font-size:var(--fs-sm);line-height:1.4;color:var(--mt);min-width:0}
#fe-ask-state{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.fe-ask-status[hidden]{display:none}
#fe-ask-thread{position:relative;display:flex;flex-direction:column;gap:var(--sp-5);padding:var(--sp-2) var(--sp-5) var(--sp-5) var(--sp-5)}
.fe-ask-turn{position:relative;display:flex;flex-direction:column;gap:var(--sp-3)}
.fe-ask-q{align-self:flex-end;max-width:88%;padding:var(--sp-3) var(--sp-4);border-radius:var(--pop-r) var(--pop-r) var(--r-xs) var(--pop-r);background:color-mix(in srgb,var(--ac) 16%,transparent);color:var(--tx);font-size:var(--fs-md);line-height:1.45;white-space:pre-wrap;overflow-wrap:anywhere}
.fe-ask-day{align-self:center;color:var(--dm);font-size:var(--fs-xs)}
.fe-ask-a.fe-md{padding:0;font-size:var(--fs-md);line-height:1.55;max-width:none}
/* renderMarkdown wraps its output in its own .fe-md, which must not pad again. */
.fe-ask-a .fe-md{padding:0;font-size:inherit;max-width:none}
.fe-ask-wait{color:var(--dm)}
.fe-ask-meta{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-xs);color:var(--dm)}
.fe-ask-meta:empty{display:none}.fe-ask-foot2{display:flex;align-items:center;gap:var(--sp-3);min-height:var(--btn-h)}
.fe-ask-foot2{position:relative}
.fe-ask-acts{position:absolute;right:0;display:flex;gap:var(--sp-1);padding-left:var(--sp-6);background:linear-gradient(to right,transparent,var(--ask-bg,var(--side)) var(--sp-6));opacity:0;transition:opacity var(--t-fast) var(--ease)}
.fe-ask-turn:hover .fe-ask-acts,.fe-ask-turn:focus-within .fe-ask-acts{opacity:1}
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
.fe-ask-form{position:sticky;bottom:0;margin-top:auto;padding:var(--sp-4) var(--sp-4) var(--sp-4);background:linear-gradient(to bottom,transparent,var(--side) 14px)}
.fe-ask-box{display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-4) var(--sp-4) var(--sp-3) var(--sp-4);border:1px solid var(--bd2);border-radius:14px;background:var(--bg);transition:border-color var(--t-fast) var(--ease)}
.fe-ask-box:focus-within{border-color:var(--ac)}
#fe-ask-q{width:100%;min-height:var(--ctl-sm);max-height:140px;padding:0;border:0;outline:0;resize:none;background:none;color:var(--tx);font:inherit;font-size:var(--fs-md);line-height:1.45}
#fe-ask-q::placeholder{color:var(--dm)}
.fe-ask-foot{display:flex;align-items:center;gap:var(--sp-4)}
.fe-ask-ctx{flex:1;min-width:0;display:inline-flex;align-items:center;gap:var(--sp-2);font-size:var(--fs-xs);color:var(--dm)}
.fe-ask-ctx span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-ask-ctx svg{width:11px;height:11px;flex:none}
.fe-ask-send{flex:none}

.fe-ask-send.stop svg{display:none}
.fe-ask-send.stop::before{content:'';width:9px;height:9px;border-radius:2px;background:currentColor}
.fe-ask-hist{position:absolute;right:0;top:32px;width:min(320px,calc(100vw - 24px));max-height:min(440px,70vh);overflow:hidden;padding:var(--sp-3);border:1px solid var(--pop-bd,var(--bd2));border-radius:10px;background:var(--pop-bg,var(--s2));box-shadow:var(--pop-sh);backdrop-filter:var(--pop-blur);-webkit-backdrop-filter:var(--pop-blur)}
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
#fe-statusbar{min-width:0;overflow:hidden;white-space:nowrap}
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
.fe-set-card{overflow:hidden}
.fe-set-card > .fe-set:first-child{border-top:0}
.fe-set-card > .fe-set-note:first-child{padding-top:var(--sp-5)}
.fe-set-card #fe-st-reset-rules{margin:var(--sp-4) var(--sp-6) var(--sp-5)}
/* Theme and palette pickers: a small window drawn in the colours each one
   picks. Palette windows follow the current mode; mode windows show both. */
.fe-set-sws{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:var(--sp-3)}
.fe-set-sw{position:relative;display:flex;flex-direction:column;align-items:center;border-radius:10px;cursor:pointer;font-size:var(--fs-md);color:var(--mt);transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease);gap:var(--sp-3);padding:var(--sp-3)}
.fe-set-thumb{position:relative;display:block;width:68px;height:46px;border-radius:var(--row-r);overflow:hidden;background:var(--b);
  box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--t) 14%,transparent),0 1px 3px rgb(var(--ink) / .18);
  --t:#fff;--c:color-mix(in srgb,var(--b) 78%,rgb(var(--ink)));transition:box-shadow var(--t-fast) var(--ease)}
.fe-set-thumb i{position:absolute;display:block}
.fe-set-thumb .sb{left:0;top:0;bottom:0;width:18px;background:var(--c)}
.fe-set-thumb .r1,.fe-set-thumb .r2{left:25px;height:4px;border-radius:2px;background:var(--t);opacity:.42}
.fe-set-thumb .r1{top:11px;width:32px}
.fe-set-thumb .r2{top:20px;width:22px;opacity:.26}
.fe-set-thumb .pill{left:25px;bottom:9px;width:20px;height:7px;border-radius:var(--r-xs);background:var(--a)}
.fe-set-sw:has(input:checked) .fe-set-thumb{box-shadow:0 0 0 2px var(--ac),0 1px 3px rgb(var(--ink) / .18)}
.fe-set-sw:has(.fe-set-thumb):has(input:checked){background:none}
.fe-set-sw:has(.fe-set-thumb):hover{background:none}
.fe-set-sw:has(.fe-set-thumb):hover .fe-set-thumb{box-shadow:0 0 0 2px color-mix(in srgb,var(--ac) 45%,transparent),0 1px 3px rgb(var(--ink) / .18)}
.fe-set-sw:has(.fe-set-thumb):has(input:checked):hover .fe-set-thumb{box-shadow:0 0 0 2px var(--ac),0 1px 3px rgb(var(--ink) / .18)}
.fe-set-sw:has(input:focus-visible) .fe-set-thumb{outline:2px solid var(--ac);outline-offset:3px}
.fe-set-thumb[data-p="slate"]{--a:#3cc6c0;--b:#1c2328}
.fe-set-thumb[data-p="violet"]{--a:#9d7cff;--b:#1f1f27}
.fe-set-thumb[data-p="sand"]{--a:#e8789a;--b:#24201c}
.fe-set-thumb[data-p="ink"]{--a:#f2f2f3;--b:#1b1b1d}
#fe[data-theme="light"] .fe-set-thumb[data-p]{--t:#000;--c:color-mix(in srgb,var(--b) 90%,rgb(var(--ink)))}
#fe[data-theme="light"] .fe-set-thumb[data-p="slate"]{--a:#0e8f8a;--b:#eef3f5}
#fe[data-theme="light"] .fe-set-thumb[data-p="violet"]{--a:#6d4aff;--b:#f3f3f8}
#fe[data-theme="light"] .fe-set-thumb[data-p="sand"]{--a:#c2406b;--b:#f5efe7}
#fe[data-theme="light"] .fe-set-thumb[data-p="ink"]{--a:#141414;--b:#f4f4f4}
#fe .fe-set-thumb[data-mode="dark"]{--a:var(--ac);--b:#1c2328;--t:#fff;--c:#131a1e}
#fe .fe-set-thumb[data-mode="light"]{--a:var(--ac);--b:#f4f6f8;--t:#000;--c:#e2e7eb}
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
.fe-dp-bar{position:sticky;top:calc(var(--dp-pad-y) * -1);z-index:1;margin:0 0 var(--sp-6);display:flex;flex-wrap:wrap;align-items:center;gap:var(--sp-2);padding:var(--sp-2) var(--sp-2) var(--sp-2) var(--sp-5);background:var(--card);border:1px solid var(--bd);border-radius:var(--row-r);box-shadow:0 var(--sp-2) var(--sp-5) rgb(var(--ink) / .08)}
.fe-dp-bar .fe-dv-meter{margin-left:0}
.fe-dp-bar-gap{flex:1}
.fe-dp-bar-end{display:flex;align-items:center;gap:var(--sp-2);margin-left:auto}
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
.fe-dp-card{display:flex;flex-direction:column;gap:var(--sp-4);padding:var(--sp-5) var(--sp-6);border-left:3px solid var(--bd);outline:none;transition:border-color var(--t-fast) var(--ease),box-shadow var(--t-fast) var(--ease)}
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
.fe-ask-side-top{display:flex;align-items:center;justify-content:space-between;gap:var(--sp-3);flex:none;padding:var(--sp-4) var(--sp-3) var(--sp-4) var(--sp-4)}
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
.fe-ask-large-box > #fe-ask{--ask-bg:var(--card);flex:1;min-width:0;min-height:0;overflow:hidden;--ask-in:max(var(--sp-6),calc((100% - 760px) / 2))}
.fe-ask-large-box .fe-ask-top{flex:none;gap:var(--sp-2);margin:0;padding:var(--sp-4) var(--sp-4) var(--sp-4) var(--sp-6);border-bottom:1px solid var(--bd)}
.fe-ask-large-box .fe-ask-top:has(#fe-ask-side-btn:not([hidden])){padding-left:var(--sp-4)}
.fe-ask-large-box .fe-ask-title{font-size:var(--fs-lg)}
.fe-ask-large-box .fe-ask-rename{max-width:420px}
.fe-ask-large-box #fe-ask-thread{flex:1;min-height:0;overflow-y:auto;gap:var(--sp-7);padding:var(--sp-6) var(--ask-in) var(--sp-7)}
.fe-ask-large-box #fe-ask-thread:not(:has(.fe-ask-turn)){display:none}
.fe-ask-large-box .fe-ask-turn{gap:var(--sp-5);flex:none}
.fe-ask-large-box .fe-ask-q{max-width:80%;padding:var(--sp-4) var(--sp-6);border-radius:18px 18px 5px 18px;font-size:var(--fs-lg);line-height:1.5}
.fe-ask-large-box .fe-ask-a.fe-md{font-size:var(--fs-lg);line-height:1.65}
.fe-ask-large-box .fe-ask-empty{font-size:var(--fs-lg)}
.fe-ask-large-box .fe-ask-mark{width:60px;height:60px}
.fe-ask-large-box .fe-ask-mark svg{width:26px;height:26px}
.fe-ask-large-box .fe-ask-form{position:static;flex:none;margin:0;padding:0 var(--ask-in) var(--sp-6);background:none}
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
  :root,#fe{--t-fast:0ms;--t-base:0ms;--t-slow:0ms}
  #fe-hint{transition:none}
  #fe-allow{animation:none}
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
  .fe-dlg-title{border-right:0}
  .fe-dlg-tabs{grid-row:2;flex-direction:row;border-right:0;border-bottom:1px solid var(--bd)}
  .fe-dlg-tab{flex:none}
  .fe-dlg-tab i{display:none}
  .fe-dlg-pane{grid-column:1;grid-row:3}
  /* Settings rows stack: the label, then the control the full width. Written
     one step more specific than the wide rules in styles-ui.ts, which come later. */
  .fe-set-card .fe-set{flex-direction:column;align-items:stretch;gap:var(--sp-4)}
  .fe-set > .fe-set-c{max-width:none;justify-content:flex-start}
  .fe-set-c .fe-set-sws.grid4{grid-template-columns:repeat(auto-fill,minmax(68px,1fr));justify-content:start}
  .fe-set-sws.grid8{grid-template-columns:repeat(auto-fill,minmax(56px,1fr))}
  .fe-set-c .fe-set-sws{width:100%;justify-content:flex-start}
  /* Help: one column of cards; the page header needs no room for the buttons. */
  .fe-dlg-pane .fe-hcs{grid-template-columns:minmax(0,1fr)}
  .fe-dlg-ph{padding-right:var(--sp-8)}
  .fe-km-g .fe-km-i{flex-wrap:wrap;padding-block:var(--sp-2)}
  .fe-km-i .fe-km-k{flex-wrap:wrap;margin-left:auto}
}
`;var ra=`
/* Palettes beyond the first four: dark tokens, then light. */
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
/* System: half dark, half light. */
#fe .fe-set-thumb[data-mode="system"]{--a:var(--ac);--b:#1c2328;--t:#fff;--c:#131a1e;background:linear-gradient(135deg,var(--thumb-dark) 50%,var(--thumb-light) 50%)}
#fe .fe-set-thumb[data-mode="system"] .sb{background:linear-gradient(135deg,var(--thumb-dark-2) 50%,var(--thumb-light-2) 50%)}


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
.fe-st-fontsample{display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-5) var(--sp-6);background:var(--bg);border-bottom:1px solid color-mix(in srgb,var(--bd) 70%,transparent)}
.fe-st-fontsample b{font:600 calc(var(--fs-xl) * 1.1) var(--font-head)}
.fe-st-fontsample span{font:var(--fs-md) var(--font-text);color:var(--mt)}
.fe-st-fontsample code{font:var(--fs-md) var(--mono);color:var(--mt)}
.fe-st-readsample{padding:var(--sp-5) var(--sp-6);background:var(--bg);border-bottom:1px solid color-mix(in srgb,var(--bd) 70%,transparent)}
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
/* Theme: mode and palette side by side, each named above its swatches; the
   palettes sit eight to a row in smaller windows. */
.fe-set-theme{align-items:flex-start;gap:var(--sp-8)}
.fe-set-pick{display:flex;flex-direction:column;gap:var(--sp-3);min-width:0}
.fe-set-pick:last-child{flex:1}
.fe-set-pick .fe-set-sws{justify-content:flex-start}
.fe-set-sws.grid8{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:var(--sp-1) var(--sp-2)}
.fe-set-sws.grid8 .fe-set-sw{padding:var(--sp-2) 0;gap:var(--sp-2);font-size:var(--fs-sm)}
.fe-set-sws.grid8 .fe-set-thumb{width:100%;max-width:56px;height:var(--ctl-lg)}
.fe-set-sws.grid8 .fe-set-thumb .sb{width:13px}
.fe-set-sws.grid8 .fe-set-thumb .r1{left:19px;top:7px;width:24px}
.fe-set-sws.grid8 .fe-set-thumb .r2{left:19px;top:13px;width:16px}
.fe-set-sws.grid8 .fe-set-thumb .pill{left:19px;bottom:5px;width:16px;height:var(--sp-3)}

/* Icon button: no fill until hovered. */
.fe-ibtn{flex:none}




/* Segmented: a row of buttons with one on (docs/system/segmented.md). The
   group is one control high, md 28 (the default) or lg 32 with data-size;
   its items are 4px shorter, rounded squares inside it. An item with only
   an icon is square. */
.fe-seg{--seg-h:var(--ctl-md);display:inline-flex;align-items:stretch;gap:var(--sp-1);height:var(--seg-h);padding:var(--sp-1);box-sizing:border-box;border-radius:var(--row-r);
  background:color-mix(in srgb,var(--tx) 6%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--bd2) 60%,transparent)}
.fe-seg[data-size="lg"]{--seg-h:var(--ctl-lg)}
.fe-seg-b{display:inline-flex;align-items:center;justify-content:center;gap:var(--sp-3);min-width:calc(var(--seg-h) - 4px);padding:0 var(--sp-4);border:0;border-radius:var(--r-sm);
  background:none;color:var(--mt);font:inherit;font-size:var(--type-ui);font-weight:500;cursor:pointer;white-space:nowrap;box-sizing:border-box;
  transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease)}
.fe-seg-b.ico{width:calc(var(--seg-h) - 4px);padding:0}
.fe-seg-b svg{flex:none;width:14px;height:14px}
.fe-seg-b:hover{color:var(--tx);background:var(--hover)}
.fe-seg-b.on,.fe-seg-b.on:hover{color:var(--ac);background:var(--on)}
.fe-seg-b:focus-visible{outline:2px solid var(--ac);outline-offset:1px}

/* A slider that steps through set values, with the value beside it. */
.fe-sld{display:inline-flex;align-items:center;gap:var(--sp-5);width:240px;--pct:50%}
.fe-sld input{flex:1;min-width:0;height:20px;margin:0;background:none;appearance:none;-webkit-appearance:none;cursor:pointer}
.fe-sld input::-webkit-slider-runnable-track{height:4px;border-radius:2px;
  background:linear-gradient(90deg,var(--ac) var(--pct),color-mix(in srgb,var(--tx) 14%,transparent) var(--pct))}
.fe-sld input::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;margin-top:-6px;border-radius:50%;background:rgb(var(--paper));
  box-shadow:0 0 0 1px rgb(var(--ink) / .14),0 1px 3px rgb(var(--ink) / .3);transition:transform var(--t-fast) var(--ease)}
.fe-sld input:hover::-webkit-slider-thumb{transform:scale(1.12)}
.fe-sld input:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 3px color-mix(in srgb,var(--ac) 40%,transparent),0 1px 3px rgb(var(--ink) / .3)}
.fe-sld output{min-width:48px;padding:var(--sp-2) var(--sp-4);border-radius:var(--r-sm);background:color-mix(in srgb,var(--tx) 6%,transparent);font:500 var(--fs-md) var(--mono);color:var(--tx);text-align:center}

/* A dropdown button and its list. */
.fe-dd{--dd-h:var(--ctl-md);display:inline-flex}
.fe-dd[data-size="lg"]{--dd-h:var(--ctl-lg)}
.fe-dd-btn{display:inline-flex;align-items:center;gap:var(--sp-4);min-width:160px;height:var(--dd-h);padding:0 var(--sp-4);border:1px solid var(--bd2);border-radius:var(--row-r);background:var(--bg);
  color:var(--tx);font:inherit;font-size:var(--type-ui);cursor:pointer;transition:border-color var(--t-fast) var(--ease)}
/* The same surface and hairline as a TextBox: fields and dropdowns read as one family. */
.fe-dd-btn:hover{border-color:color-mix(in srgb,var(--mt) 60%,var(--bd2))}
.fe-dd-btn[aria-expanded="true"]{border-color:var(--ac)}
.fe-dd-btn:focus-visible{outline:2px solid var(--ac);outline-offset:1px}
.fe-dd-cur{flex:1;display:flex;align-items:center;gap:var(--sp-4);min-width:0;text-align:left}
.fe-dd-cur span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-dd-cur svg{flex:none;width:14px;height:14px;color:var(--mt)}
.fe-dd-btn > svg{flex:none;color:var(--dm)}
.fe-dd-none{color:var(--dm)}
.fe-dd-list{position:fixed;z-index:var(--z-toast);max-height:min(360px,60vh);overflow-y:auto;padding:var(--sp-2);border-radius:var(--pop-r);
  background:var(--pop-bg);border:1px solid var(--pop-bd);box-shadow:var(--pop-sh);backdrop-filter:var(--pop-blur);-webkit-backdrop-filter:var(--pop-blur);animation:fe-rise var(--t-fast) var(--ease)}
.fe-dd-opt{display:flex;align-items:center;gap:var(--sp-4);min-height:var(--ctl-lg);padding:0 var(--sp-4);border-radius:7px;color:var(--tx);font-size:var(--row-fs);cursor:pointer;white-space:nowrap}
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
  font:inherit;font-size:var(--type-small);line-height:1;white-space:nowrap;vertical-align:middle}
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
button.chip{cursor:pointer;transition:background var(--t-fast) var(--ease),color var(--t-fast) var(--ease),border-color var(--t-fast) var(--ease)}
button.chip:not(:disabled):hover{color:var(--tx);background:var(--hover)}
button.chip[data-add]:not(:disabled):hover{border-style:solid;border-color:var(--ac)}
.chip.on,.chip[aria-pressed="true"],button.chip.on:hover{color:var(--tx);background:color-mix(in srgb,var(--chip,var(--ac)) 22%,transparent)}
button.chip:focus-visible{outline:2px solid var(--ac);outline-offset:1px}
button.chip:disabled{opacity:.45;cursor:default}
/* Badge: a count in a small pill (docs/system/badge.md). Class badge.
   data-size: sm 14 on an icon's corner, md 18 (the default). data-tone:
   soft (the default), solid, quiet. Empty, it hides. */
.badge{--badge-h:18px;display:inline-flex;align-items:center;justify-content:center;gap:var(--sp-1);min-width:var(--badge-h);height:var(--badge-h);padding:0 var(--sp-2);
  box-sizing:border-box;border-radius:var(--r-full);background:color-mix(in srgb,var(--ac) 16%,transparent);color:var(--tx);
  font-size:var(--fs-xs);font-weight:500;line-height:1;font-variant-numeric:tabular-nums;white-space:nowrap;vertical-align:middle}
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
.fe-chipin{display:flex;flex-wrap:wrap;align-items:center;gap:var(--sp-2);width:300px;max-width:100%;min-height:var(--ctl-lg);padding:var(--sp-1) var(--sp-3);box-sizing:border-box;border:1px solid var(--bd2);border-radius:var(--row-r);background:var(--bg);cursor:text}
.fe-set.wide .fe-chipin{width:100%}
.fe-chipin:focus-within{border-color:var(--ac)}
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
#fe-st-defview .fe-seg-b{display:flex;flex-direction:column;align-items:center;gap:var(--sp-3);height:auto;padding:var(--sp-4) var(--sp-2) var(--sp-3);border:1px solid var(--bd);border-radius:10px;background:none;color:var(--mt)}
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
.fe-rule-ico{display:grid;place-items:center;width:34px;height:34px;padding:0;border:1px solid var(--bd2);border-radius:var(--row-r);background:var(--card);cursor:pointer}
.fe-rule-ico:hover{border-color:var(--ac)}
.fe-rule-ico svg{width:18px;height:20px}
.fe-st-rule-pattern{width:100%}
.fe-rule-n{min-width:26px;padding:var(--sp-1) var(--sp-3);border-radius:10px;background:color-mix(in srgb,var(--tx) 7%,transparent);color:var(--mt);font:500 var(--fs-sm) var(--mono);text-align:center}
.fe-tc-pop{position:fixed;display:flex;flex-wrap:wrap;align-items:center;gap:var(--sp-3);width:220px;padding:var(--sp-4);border-radius:var(--pop-r);background:var(--pop-bg);border:1px solid var(--pop-bd);box-shadow:var(--pop-sh);backdrop-filter:var(--pop-blur);z-index:var(--z-pop,60)}
.fe-rule-pop{position:fixed;width:330px;padding:var(--sp-5);border-radius:var(--pop-r);display:flex;flex-direction:column;gap:var(--sp-5);
  background:var(--pop-bg);border:1px solid var(--pop-bd);box-shadow:var(--pop-sh);backdrop-filter:var(--pop-blur);-webkit-backdrop-filter:var(--pop-blur);animation:fe-rise var(--t-fast) var(--ease)}
.fe-rp-sec{display:flex;flex-direction:column;gap:var(--sp-3)}
.fe-rp-l{font-size:var(--fs-xs);font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--dm)}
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
.fe-dlg-results>.fe-dlg-pane{display:flex;flex-direction:column;gap:var(--sp-6);padding:0;overflow:visible;min-height:auto}
.fe-dlg-results .fe-dlg-ph{position:static}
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
.fe-st-lenses{display:flex;flex-direction:column;gap:2px;max-width:420px}
.fe-lens-row{display:grid;grid-template-columns:24px 20px minmax(0,1fr) auto;align-items:center;gap:var(--sp-4);padding:var(--sp-2) var(--sp-3) var(--sp-2) var(--sp-1);border-radius:var(--row-r);background:var(--card)}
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
.fe-ow-color{display:grid;place-items:center;width:34px;height:34px;padding:0;border:1px solid var(--bd2);border-radius:var(--row-r);background:var(--card);cursor:pointer}
.fe-ow-color:hover{border-color:var(--ac)}
.fe-ow-color:focus-visible,.fe-rule-ico:focus-visible{outline:2px solid var(--ac);outline-offset:1px}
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
.fe-ai-hero{display:flex;align-items:center;gap:var(--sp-5);padding:var(--sp-6) 18px;border-radius:14px;background:linear-gradient(135deg,color-mix(in srgb,var(--nc-purple) 18%,var(--card)),var(--card));
  border:1px solid color-mix(in srgb,var(--nc-purple) 30%,var(--bd))}
.fe-ai-hero .fe-st-ai-head{margin:0}
.fe-ai-hero .fe-st-ai-blink,.fe-ai-hero .fe-st-ai-blink .dot{width:12px;height:12px}
.fe-ai-hero-tx{flex:1;display:flex;flex-direction:column;gap:var(--sp-2);min-width:0}
.fe-ai-hero-tx b{font-size:var(--fs-xl);font-weight:650;color:var(--tx)}
.fe-ai-hero-tx span{font-size:var(--fs-md);color:var(--mt);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#fe-st-ai-grid{display:grid;grid-template-columns:auto 1fr;gap:var(--sp-2) var(--sp-5);padding:var(--sp-4) var(--sp-6) var(--sp-5);border-top:1px solid color-mix(in srgb,var(--bd) 70%,transparent)}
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
.fe-pal-wrap{position:fixed;inset:0;z-index:var(--z-tip);display:flex;justify-content:center;align-items:flex-start;padding-top:12vh;background:rgb(var(--ink) / .32);animation:fe-fade var(--t-fast) var(--ease)}
.fe-pal{width:min(640px,calc(100vw - 32px));max-height:min(560px,72vh);display:flex;flex-direction:column;border-radius:16px;overflow:hidden;
  background:var(--card);border:1px solid var(--pop-bd);box-shadow:0 24px 64px rgb(var(--ink) / .45),0 2px 8px rgb(var(--ink) / .25);animation:fe-rise var(--t-base) var(--ease)}
.fe-pal-q{display:flex;align-items:center;gap:var(--sp-4);padding:var(--sp-5) var(--sp-6);border-bottom:1px solid var(--bd);color:var(--dm)}
.fe-pal-q input{flex:1;border:0;outline:0;background:none;color:var(--tx);font:inherit;font-size:var(--fs-xl)}
.fe-pal-list{flex:1;overflow-y:auto;padding:var(--sp-3)}
/* Palette tabs: one per kind of entry, each with its own colour, which the
   entries of that kind share. */
.fe-pal-tabs{flex:none;display:flex;flex-wrap:wrap;gap:var(--sp-1);padding:var(--sp-2) var(--sp-3);border-bottom:1px solid var(--bd)}
.fe-pal-tab{display:inline-flex;align-items:center;gap:var(--sp-2);flex:none;height:var(--ctl-md);padding:0 var(--sp-3);border:0;border-radius:var(--r-full);background:none;color:var(--mt);font:inherit;font-size:var(--fs-sm);cursor:pointer;transition:background var(--t-fast),color var(--t-fast)}
.fe-pal-tab svg{width:1.1em;height:1.1em;color:var(--tab-c,var(--mt))}
.fe-pal-tab i{font-style:normal;color:var(--dm);font-size:var(--fs-xs)}
.fe-pal-tab:hover{background:var(--hover);color:var(--tx)}
.fe-pal-tab.on{background:color-mix(in srgb,var(--tab-c,var(--ac)) 16%,transparent);color:var(--tx)}
.fe-pal-tab.is-empty{opacity:.45}
.fe-pal-tab[data-tab="actions"],.fe-pal-i[data-tab="actions"]{--tab-c:var(--ac)}
.fe-pal-tab[data-tab="tabs"],.fe-pal-i[data-tab="tabs"]{--tab-c:var(--nc-blue)}
.fe-pal-tab[data-tab="saved"],.fe-pal-i[data-tab="saved"]{--tab-c:var(--nc-yellow)}
.fe-pal-tab[data-tab="recent"],.fe-pal-i[data-tab="recent"]{--tab-c:var(--nc-purple)}
.fe-pal-tab[data-tab="notes"],.fe-pal-i[data-tab="notes"]{--tab-c:var(--nc-green)}
.fe-pal-tab[data-tab="here"],.fe-pal-i[data-tab="here"]{--tab-c:var(--dir)}
.fe-pal-tab[data-tab="comments"],.fe-pal-i[data-tab="comments"]{--tab-c:var(--nc-orange)}
.fe-pal-tab[data-tab="chats"],.fe-pal-i[data-tab="chats"]{--tab-c:var(--nc-pink)}
.fe-pal-g{padding:var(--sp-4) var(--sp-4) var(--sp-2)}
.fe-pal-i{display:flex;align-items:center;gap:var(--sp-4);min-height:36px;padding:0 var(--sp-4);border-radius:9px;color:var(--tx);font-size:var(--row-fs);cursor:pointer}
.fe-pal-i svg{flex:none;width:16px;height:16px;color:var(--tab-c,var(--mt))}
.fe-pal-t{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fe-pal-s{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--dm);font-size:var(--fs-sm)}
.fe-pal-i kbd,.fe-pal kbd,.fe-chord kbd,.fe-hints kbd,#fe-hint kbd{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;padding:0 var(--sp-3);border-radius:5px;
  background:color-mix(in srgb,var(--tx) 8%,transparent);box-shadow:inset 0 -1px 0 color-mix(in srgb,var(--tx) 14%,transparent);color:var(--mt);font:600 var(--fs-xs) var(--mono);white-space:nowrap}
.fe-pal-i kbd{margin-left:auto}
.fe-pal-foot{display:flex;gap:var(--sp-6);padding:var(--sp-4) var(--sp-5);border-top:1px solid var(--bd);font-size:var(--fs-sm);color:var(--dm)}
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
`;function h(e){return String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var ar="file://",na=()=>ar;var ia=e=>e.startsWith(ar+"/");function oa(e){return ar+e.split("/").map(encodeURIComponent).join("/")}var li=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hour12:!1});function ct(e,t=new Date){let r=new Date(typeof e=="string"?Date.parse(e):e);if(isNaN(r.getTime()))return"";let a=li.format(r),i=l=>new Date(l.getFullYear(),l.getMonth(),l.getDate()).getTime(),s=Math.round((i(t)-i(r))/864e5);return s===0?`Today ${a}`:s===1?`Yesterday ${a}`:s>1&&s<7?`${di.format(r)} ${a}`:r.getFullYear()===t.getFullYear()?`${aa.format(r)} ${a}`:`${aa.format(r)} ${r.getFullYear()}`}var di=new Intl.DateTimeFormat("en-US",{weekday:"short"}),aa=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric"}),sa=e=>/^\d{4}-\d\d-\d\d[T ]\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:?\d\d)?$/.test(e.trim()),Hs={short:new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric"}),full:new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",year:"numeric"})};function et(e){return navigator.clipboard.writeText(e).then(()=>!0).catch(()=>{try{let t=document.createElement("textarea");t.value=e,document.body.appendChild(t),t.select();let r=document.execCommand("copy");return t.remove(),r}catch{return!1}})}function ci(e,t=10){let r=Array.from(e);return r.length<=t+6?{head:e,tail:""}:{head:r.slice(0,r.length-t).join(""),tail:r.slice(r.length-t).join("")}}function nr(e){let{head:t,tail:r}=ci(e);return`<span class="fe-mid"><span class="fe-mid-h">${h(t)}</span>${r?`<span class="fe-mid-t">${h(r)}</span>`:""}</span>`}var tt={popover:{esc:!0,outside:!0,anchor:!0,scroll:!0,blur:!0},hovercard:{esc:!0,scroll:!0},transient:{},command:{esc:!0,outside:!0},dialog:{esc:!0},float:{esc:!0}},la={command:!0,dialog:!0,float:!0},be=[],ir=typeof HTMLElement<"u"&&typeof HTMLElement.prototype.showPopover=="function",da=!1,We=null,ca=null,fa=0,pi='button:not([disabled]),[href],input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';function Le(e,t){if(gi(),t.anchor&&We===t.anchor)return We=null,{el:e,kind:t.kind,open:!1,close(){},place(){}};be.find(x=>x.el===e)?.close("replaced"),t.group&&be.filter(x=>x.opts.group===t.group).forEach(x=>x.close("replaced"));let a=document.getElementById("fe")??document.body,i=!e.isConnected;i&&a.appendChild(e),e.dataset.layer=t.kind,t.role&&e.setAttribute("role",t.role),t.label&&e.setAttribute("aria-label",t.label),la[t.kind]&&e.setAttribute("aria-modal","true"),ir&&(e.setAttribute("popover","manual"),e.showPopover());let s=t.anchor??null;s?.setAttribute("aria-expanded","true"),s&&e.id&&s.setAttribute("aria-controls",e.id);let l=!0,c={el:e,kind:t.kind,opts:t,returnTo:document.activeElement,at:null,seq:0,get open(){return l},place:()=>pa(e,t),close(x="api"){if(!l)return;l=!1;let k=be.indexOf(c);k>=0&&be.splice(k,1),s?.setAttribute("aria-expanded","false");let y=e.contains(document.activeElement);if(ir&&e.matches(":popover-open")&&e.hidePopover(),e.removeAttribute("popover"),delete e.dataset.layer,i&&e.remove(),(y||document.activeElement===document.body)&&c.returnTo!==document.body){let $=s??c.returnTo;$?.isConnected&&$.focus({preventScroll:!0})}t.onClose?.(x)}};be.push(c),c.seq=++fa,pa(e,t),c.at=(s??t.origin)?.getBoundingClientRect()??null;let u=t.focus??(la[t.kind]?"first":"none");return u==="first"?e.querySelector(pi)?.focus({preventScroll:!0}):u instanceof HTMLElement&&u.focus({preventScroll:!0}),c}function Tt(e){if(ir){if(e.matches(":popover-open")){let t=Number(e.dataset.raised);if(!be.some(r=>r.seq>t)||e.contains(document.activeElement))return}e.dataset.raised=String(fa),e.hasAttribute("popover")||e.setAttribute("popover","manual"),e.matches(":popover-open")&&e.hidePopover(),e.showPopover(),e.offsetWidth}}function ga(){return be.some(e=>tt[e.kind].esc)}function pa(e,t){let r=t.place??(t.point?"point":t.anchor?"below":"none");if(r==="none"||t.anchor&&!t.anchor.isConnected)return;e.style.position="fixed",e.style.margin="0",e.style.inset="auto";let a=t.offset??4,i=8;e.style.maxHeight="",e.offsetHeight>innerHeight-i*2&&(e.style.maxHeight=`${innerHeight-i*2}px`,e.style.overflowY="auto");let s=e.offsetWidth,l=e.offsetHeight,c,u;if(r==="point"&&t.point)c=t.point.x,u=t.point.y;else{let x=(t.anchor??e).getBoundingClientRect();if(r==="right")c=x.right+a,u=x.top;else{c=t.align==="end"?x.right-s:x.left;let k=x.bottom+a,y=x.top-a-l;u=r==="above"?y>=i?y:k:k+l<=innerHeight-i||y<i?k:y}}e.style.left=`${Math.max(i,Math.min(c,innerWidth-s-i))}px`,e.style.top=`${Math.max(i,Math.min(u,innerHeight-l-i))}px`}var fi=[];function gi(){da||(da=!0,document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;be.filter(r=>r.kind==="hovercard").forEach(r=>r.close("esc"));let t=[...be].reverse().find(r=>tt[r.kind].esc&&!r.opts.keepOnEsc?.());t&&(e.preventDefault(),e.stopPropagation(),t.close("esc"))},!0),document.addEventListener("pointerdown",e=>{ca=e.target;let t=e.target,r=be[be.length-1];if(!r){fi.forEach(i=>{i.isOpen()&&!i.el.contains(t)&&i.close()});return}if(r.el.contains(t))return;let a=r.opts.anchor;if(a?.contains(t)){tt[r.kind].anchor&&(r.close("anchor"),We=a);return}We=null,tt[r.kind].outside&&r.close("outside")},!0),document.addEventListener("click",e=>{We&&setTimeout(()=>{We=null});let t=be[be.length-1],r=t?.opts.backdrop;r&&e.target===r&&ca===r&&t.close("outside")},!0),document.addEventListener("keydown",()=>{We=null},!0),document.addEventListener("scroll",e=>{let t=e.target;for(let r of[...be]){if(!tt[r.kind].scroll||r.el.contains(t))continue;let a=r.opts.anchor??r.opts.origin;if(a&&r.at){let i=a.getBoundingClientRect();if(Math.abs(i.top-r.at.top)<2&&Math.abs(i.left-r.at.left)<2)continue}r.close("scroll")}},!0),document.addEventListener("focusin",e=>{let t=e.target;for(let r of[...be])tt[r.kind].blur&&!r.el.contains(t)&&!r.opts.anchor?.contains(t)&&r.close("blur")}))}function zt(e,t,r="Cancel"){return new Promise(a=>{let i=document.createElement("div");i.className="fe-dlg fe-yesno",i.innerHTML=`<div class="fe-dlg-bg scrim"></div>
      <div class="panel fe-yesno-box" role="alertdialog" aria-label="${h(e)}" tabindex="-1">
        <p>${h(e)}</p>
        <div class="fe-yesno-acts">
          <button type="button" class="btn" data-a="no">${h(r)}</button>
          <button type="button" class="btn" data-variant="solid" data-tone="danger" data-a="yes">${h(t)}</button>
        </div>
      </div>`,(document.getElementById("fe")??document.body).append(i);let s=!1,l=Le(i,{kind:"dialog",place:"none",backdrop:i.querySelector(".fe-dlg-bg"),focus:i.querySelector('[data-a="no"]'),onClose:()=>{i.remove(),a(s)}});i.addEventListener("click",c=>{let u=c.target.closest("[data-a]")?.dataset.a;u&&(s=u==="yes",l.close("pick"))})})}var pt=(e,t=14)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,C=e=>pt(e),ua='<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/><path d="M20 3v4M22 5h-4"/>',ha='<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',ma='<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',va='<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"/>',b={appearance:C('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),preview:C('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>'),files:C(va),exclusions:C('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M9 12h6"/>'),notes:C('<path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/>'),tab:C('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M12 13v5M9.5 15.5h5"/>'),phone:C('<rect width="12" height="20" x="6" y="2" rx="2.5"/><path d="M11 18h2"/>'),terminal:C('<path d="m7 11 2-2-2-2M11 13h4"/><rect width="18" height="18" x="3" y="3" rx="2"/>'),power:C('<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'),data:C('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>'),ai:C(ua),keyboard:C('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/>'),reset:C(ma),add:C('<path d="M5 12h14M12 5v14"/>'),export:C('<path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>'),import:C('<path d="M12 3v12M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/>'),warm:C('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'),unload:C('<path d="M2 12h20M12 2v20m-8.5-15L20.5 17M20.5 7 3.5 17M9 4l3 2 3-2M9 20l3-2 3 2"/>'),close:C('<path d="M18 6 6 18M6 6l12 12"/>'),more:C('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'),fmtBold:C('<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>'),fmtItalic:C('<path d="M19 4h-9M14 20H5M15 4 9 20"/>'),bug:C('<path d="m8 2 1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6M12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4"/>'),chevronDown:C('<path d="m6 9 6 6 6-6"/>'),fmtCode:C('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>'),fmtStrike:C('<path d="M16 4H9a3 3 0 0 0-2.83 4M14 12a4 4 0 0 1 0 8H6M4 12h16"/>'),fmtHeading:C('<path d="M6 12h12M6 20V4M18 20V4"/>'),fmtQuote:C('<path d="M17 6H3M21 12H8M21 18H8M3 12v6"/>'),fmtOlist:C('<path d="M10 12h11M10 18h11M10 6h11M4 10h2M4 6h1v4M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>'),list:C('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),task:C('<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>'),table:C('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18M12 3v18"/>'),image:C('<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>'),refresh:C('<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>'),versions:C(ma+'<path d="M12 7v5l4 2"/>'),external:C('<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'),pin:C('<path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>'),tag:C('<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1" fill="currentColor"/>'),palette:C('<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/><circle cx="13.5" cy="6.5" r="1" fill="currentColor"/><circle cx="17.5" cy="10.5" r="1" fill="currentColor"/><circle cx="8.5" cy="7.5" r="1" fill="currentColor"/><circle cx="6.5" cy="12.5" r="1" fill="currentColor"/>'),zoomIn:C('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M11 8v6M8 11h6"/>'),zoomOut:C('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M8 11h6"/>'),actualSize:C('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m7.5 9 1.5-1v8M15 9l1.5-1v8M12 10.5v.01M12 14.5v.01"/>'),rotate:C('<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>'),flip:C('<path d="m3 7 5 5-5 5zM21 7l-5 5 5 5zM12 2v2M12 8v2M12 14v2M12 20v2"/>'),fit:C('<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>'),size:C('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),rename:C('<path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/><path d="m15 5 4 4"/>'),trash:C('<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6"/>'),prev:C('<path d="m15 18-6-6 6-6"/>'),next:C('<path d="m9 18 6-6-6-6"/>'),folderOpen:C('<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>'),copy:C(ha),attach:C('<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>'),opinion:C('<path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"/><rect width="18" height="18" x="3" y="4" rx="2"/><circle cx="12" cy="10" r="2"/><path d="M8 2v2M16 2v2"/>'),quote:C('<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>'),check:C('<path d="M20 6 9 17l-5-5"/>'),eye:C('<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>'),lock:C('<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),clock:C('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),send:C('<path d="M12 19V5M5 12l7-7 7 7"/>'),plane:C('<path d="M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.63l-19 6.5a.5.5 0 0 0-.02.93l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/>'),file:C('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>'),split:C('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/>'),pickText:C('<path d="M5 3a2 2 0 0 0-2 2M19 3a2 2 0 0 1 2 2M21 19a2 2 0 0 1-2 2M5 21a2 2 0 0 1-2-2M9 3h1M9 21h1M14 3h1M14 21h1M3 9v1M21 9v1M3 14v1M21 14v1M7 8h8M7 12h10M7 16h6"/>'),comment:C('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),contents:C('<path d="M15 12H3M17 18H3M21 6H3"/>'),info:C('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'),circle:C('<circle cx="12" cy="12" r="9"/>'),dashboard:C('<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>'),archive:C('<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>'),expand:C('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),circleDashed:C('<path d="M10.1 2.18a9.93 9.93 0 0 1 3.8 0M17.6 3.71a9.95 9.95 0 0 1 2.69 2.7M21.82 10.1a9.93 9.93 0 0 1 0 3.8M20.29 17.6a9.95 9.95 0 0 1-2.7 2.69M13.9 21.82a9.94 9.94 0 0 1-3.8 0M6.4 20.29a9.95 9.95 0 0 1-2.69-2.7M2.18 13.9a9.93 9.93 0 0 1 0-3.8M3.71 6.4a9.95 9.95 0 0 1 2.7-2.69"/>'),circleCheck:C('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'),at:C('<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>'),stack:C('<path d="m12.83 2.18 8.58 3.9a1 1 0 0 1 0 1.83l-8.58 3.9a2 2 0 0 1-1.66 0L2.6 7.91a1 1 0 0 1 0-1.83l8.58-3.9a2 2 0 0 1 1.66 0z"/><path d="m22 12.5-9.17 4.16a2 2 0 0 1-1.66 0L2 12.5"/>'),link:C('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),bot:C('<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>'),copyImage:C(ha)},ba={home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',docs:va,recent:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',ask:ua,desk:'<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',down:'<path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',pics:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',apps:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',root:'<path d="M22 12H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11zM6 16h.01M10 16h.01"/>',scrnsh:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="m8 12 3 3 5-6"/>',bm:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',tabset:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65M22 12.65l-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'};var ft={column:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><rect x="1.5" y="1.5" width="10" height="10" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M4 1.5v10M9 1.5v10" stroke="currentColor" stroke-width="1.1"/></svg>',edit:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M8.5 2.5l2 2L4.5 10.5H2.5v-2z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',wrap:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M1.5 3.5h10M1.5 6.5h8a2 2 0 0 1 0 4H7m1.5-1.5L7 10.5 8.5 12M1.5 9.5h3" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',raw:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><path d="M4.5 3 1.5 6.5 4.5 10M8.5 3l3 3.5-3 3.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',copyPage:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2 9H1.5V2a.5.5 0 0 1 .5-.5h7V2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',find:'<svg width="13" height="13" viewBox="0 0 13 13" aria-hidden="true"><circle cx="5.5" cy="5.5" r="3.8" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8.4 8.4 11.5 11.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',prev:'<svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true"><path d="M2.5 7 5.5 4l3 3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',next:'<svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true"><path d="M2.5 4l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',eye:'<svg width="12" height="12" viewBox="0 0 13 13"><path d="M1 6.5C2.5 3 4.8 1.5 6.5 1.5S10.5 3 12 6.5C10.5 10 8.2 11.5 6.5 11.5S2.5 10 1 6.5z" fill="none" stroke="currentColor" stroke-width="1.2"/><circle cx="6.5" cy="6.5" r="2" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',copySmall:'<svg width="11" height="12" viewBox="0 0 11 12"><rect x="3" y="3" width="7" height="8" rx="1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M1 1h6v1" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',lines:'<svg width="11" height="11" viewBox="0 0 11 11"><path d="M2 3h7M2 6h7M2 9h4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',filter:'<svg width="14" height="14" viewBox="0 0 14 14"><path d="M1.5 2h11l-4.2 5v4.5l-2.6-1.3V7z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>',dock:'<svg width="13" height="13" viewBox="0 0 13 13"><rect x="1" y="1.5" width="11" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M8 1.5v10" stroke="currentColor" stroke-width="1.3"/></svg>',search:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>'};var hi=3e3,or=new WeakMap;function xa(e,t){let r=e.querySelector("svg");if(!r)return;let a=document.createElement("template");a.innerHTML=t.trim();let i=a.content.firstElementChild;if(i){for(let s of["width","height","class"]){let l=r.getAttribute(s);l!==null&&i.setAttribute(s,l)}i.setAttribute("aria-hidden","true"),r.replaceWith(i)}}function gt(e){if(!e)return;let t=or.get(e);t||(t={icon:e.querySelector("svg")?.outerHTML??"",timer:0},or.set(e,t),t.icon&&xa(e,b.check)),clearTimeout(t.timer),e.dataset.done="";let r=t;r.timer=window.setTimeout(()=>{delete e.dataset.done,r.icon&&xa(e,r.icon),or.delete(e)},hi)}async function wa(e,t){let r=await et(t);return r&&gt(e),r}var Ct='<svg class="chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 4.5 3.5 3 3.5-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';function ya(e){return/^#[0-9a-fA-F]{3,8}$/.test(e)||/^[a-zA-Z]{1,20}$/.test(e)?e:"#6e7681"}var me={...Object.fromEntries(Object.entries(ba).map(([e,t])=>[e,pt(t)])),drag:'<svg width="10" height="14" viewBox="0 0 10 14"><circle cx="3" cy="3" r="1.2" fill="currentColor"/><circle cx="3" cy="7" r="1.2" fill="currentColor"/><circle cx="3" cy="11" r="1.2" fill="currentColor"/><circle cx="7" cy="3" r="1.2" fill="currentColor"/><circle cx="7" cy="7" r="1.2" fill="currentColor"/><circle cx="7" cy="11" r="1.2" fill="currentColor"/></svg>'};var ka='<span class="fe-col-rz rz" data-axis="x" title="Drag to resize \xB7 double-click to reset"></span>';var mi={unavailable:"The notes host did not answer. If it is new, run native/install.sh, then reload.",notes_missing:"That file is not there any more; it may have been moved or deleted.",notes_conflict:"The file changed on disk since it was opened. Reload it, then try again.","read-failed":"The file could not be read.","write-failed":"The change could not be saved.","match-timeout":"The search took too long. Narrow it and try again."},ui=e=>e&&typeof e=="object"&&typeof e.code=="string"?e.code:"",vi=e=>e instanceof Error?e.message:typeof e=="string"?e:e?.message??"";function Ne(e,t=""){let r=mi[ui(e)];if(r)return r;let a=vi(e).trim(),i=t?`${t} failed`:"That did not work";return a?`${i}: ${a}`:`${i}.`}var $a=`<button type="button" class="btn fe-blk-x" data-icon data-size="sm" title="Save as a picture (SVG or PNG)" aria-label="Save as a picture">${b.image}</button>`;var Q=e=>e.split(" ");function bi(e){let t=new Map;for(let a of e.kw)t.set(a,"tok-kw");let r=e.kwCats;if(r){for(let a of r.ctrl??[])t.set(a,"tok-kw-ctrl");for(let a of r.type??[])t.set(a,"tok-type");for(let a of r.builtin??[])t.set(a,"tok-builtin");for(let a of r.lit??[])t.set(a,"tok-lit")}return t}var xi="if then elif else fi for while until do done case esac in function select local export readonly declare unset return exit break continue shift eval exec source alias trap set echo printf read cd test true false",Ma="const let var function return if else for while do switch case break continue new class extends super this typeof instanceof in of import export from default async await yield try catch finally throw delete void null undefined true false interface type enum implements private public protected readonly static namespace declare as is keyof never unknown any string number boolean object symbol",wi="def class return if elif else for while break continue pass import from as with lambda try except finally raise yield global nonlocal assert del in is not and or None True False async await match self",yi="select from where insert into update delete join left right inner outer full cross on using group by order having limit offset create table drop alter add column index view as and or not null primary key foreign references distinct union all values set default check constraint unique case when then else end exists between like ilike in is with returning interval asc desc cascade if replace begin commit rollback grant",ki="func package import return if else for range switch case break continue defer go chan select map struct interface type var const nil true false make new len cap append",$i="fn let mut pub use mod struct enum impl trait return if else for while loop match break continue ref self Self crate super move async await dyn where unsafe true false Some None Ok Err",Mi="query mutation subscription fragment on type interface union enum input scalar directive schema implements extend true false null",Si="syntax package import message enum service rpc returns option repeated optional required oneof map reserved public weak true false",Sa={ctrl:Q("return if else for while do switch case break continue new throw try catch finally yield await delete in of"),type:Q("interface type enum implements string number boolean object symbol any unknown never void keyof readonly as is namespace"),builtin:Q("this super console"),lit:Q("true false null undefined")},Li={ctrl:Q("return if elif else for while break continue pass raise yield try except finally with assert del in is not and or match async await"),builtin:Q("self print len range"),lit:Q("None True False")},Ei={ctrl:Q("return if else for range switch case break continue defer go select"),type:Q("chan map struct interface type"),builtin:Q("make new len cap append"),lit:Q("nil true false")},Ti={ctrl:Q("return if else for while loop match break continue move async await unsafe where"),type:Q("struct enum impl trait mod dyn"),lit:Q("true false Some None Ok Err self Self")},zi={ctrl:Q("select from where insert into update delete join on group by order having limit union with returning case when then else end"),type:Q("table view index text varchar char int integer bigint smallint serial bigserial boolean bool numeric decimal real float double precision date time timestamp timestamptz interval json jsonb uuid bytea"),builtin:Q("count sum avg min max coalesce now array_agg jsonb_build_object"),lit:Q("null true false")},Ci={shell:{line:["#"],strings:['"',"'"],vars:!0,kw:xi.split(" "),kwCats:{ctrl:Q("if then elif else fi for while until do done case esac return exit break continue"),builtin:Q("echo printf read cd test eval exec source"),lit:Q("true false")}},js:{line:["//"],block:["/*","*/"],strings:['"',"'","`"],tickML:!0,deco:!0,regexLiterals:!0,namedTypes:!0,kw:Ma.split(" "),kwCats:Sa},py:{line:["#"],strings:[],deco:!0,kw:wi.split(" "),kwCats:Li,strRules:['[rbfuRBFU]{0,2}"""[\\s\\S]*?"""',"[rbfuRBFU]{0,2}'''[\\s\\S]*?'''",'[rbfuRBFU]{0,2}"(?:\\\\.|[^"\\\\\\n])*"',"[rbfuRBFU]{0,2}'(?:\\\\.|[^'\\\\\\n])*'"]},go:{line:["//"],block:["/*","*/"],strings:['"',"`"],tickML:!0,namedTypes:!0,kw:ki.split(" "),kwCats:Ei},rs:{line:["//"],block:["/*","*/"],strings:[],namedTypes:!0,kw:$i.split(" "),kwCats:Ti,strRules:['r#+"[\\s\\S]*?"#+','r"[^"\\n]*"','b?"(?:\\\\.|[^"\\\\\\n])*"']},sql:{line:["--"],block:["/*","*/"],strings:["'",'"'],caseless:!0,kw:yi.split(" "),kwCats:zi,special:[{kind:"var",pattern:"(?<!:):[A-Za-z_]\\w*|\\$\\d+"}]},json:{strings:['"'],kw:[],kwCats:{lit:Q("true false null")},special:[{kind:"key",pattern:'"(?:\\\\.|[^"\\\\\\n])*"(?=[ \\t]*:)'}]},http:{line:["#"],strings:['"'],kw:Q("GET POST PUT PATCH DELETE HEAD OPTIONS HTTP"),kwCats:{lit:Q("true false null")},special:[{kind:"key",pattern:"^[A-Za-z][\\w-]*(?=:[ \\t])"},{kind:"key",pattern:'"(?:\\\\.|[^"\\\\\\n])*"(?=[ \\t]*:)'}]},md:{strings:[],kw:[],prose:!0,special:[{kind:"cmt",pattern:"<!--[\\s\\S]*?(?:-->|$)"},{kind:"meta",pattern:"^[ \\t]*(?:```|~~~)[^\\n]*"},{kind:"section",pattern:"^#{1,6}[ \\t][^\\n]*"},{kind:"cmt",pattern:"^>[^\\n]*"},{kind:"tag",pattern:"^[ \\t]*(?:[-*+]|\\d+[.)])(?=[ \\t])"},{kind:"str",pattern:"`[^`\\n]+`"},{kind:"key",pattern:"!?\\[[^\\]\\n]*\\]\\([^)\\n]*\\)"},{kind:"deco",pattern:"\\*\\*[^*\\n]+\\*\\*|__[^_\\n]+__"},{kind:"meta",pattern:"^[ \\t]*\\|?(?:[ \\t]*:?-{3,}:?[ \\t]*\\|)+[^\\n]*"}]},cfg:{line:["#",";"],strings:['"',"'"],vars:!0,kw:[]},cstyle:{line:["//"],block:["/*","*/"],strings:['"',"'"],deco:!0,namedTypes:!0,kw:Ma.split(" "),kwCats:Sa},css:{block:["/*","*/"],strings:['"',"'"],deco:!0,kw:[],kwCats:{lit:Q("none auto inherit initial unset transparent important")},special:[{kind:"tag",pattern:"(?<=^[ \\t]*)(?![@/*])[^\\s{};:][^{};\\n]*(?=[ \\t]*\\{)|(?<=^[ \\t]*):[^{};\\n]*(?=[ \\t]*\\{)"},{kind:"key",pattern:"(?<=^[ \\t]*|[{;][ \\t]*)-{0,2}[A-Za-z][\\w-]*(?=[ \\t]*:)"},{kind:"num",pattern:"#[0-9a-fA-F]{3,8}\\b|-?(?:\\d*\\.)?\\d+(?:px|em|rem|vh|vw|vmin|vmax|ch|ex|fr|deg|ms|s|%)?(?![\\w-])"}]},jsonc:{line:["//"],block:["/*","*/"],strings:['"'],kw:[],kwCats:{lit:Q("true false null")}},graphql:{line:["#"],strings:['"'],kw:Q(Mi),kwCats:{ctrl:Q("query mutation subscription fragment on"),type:Q("type interface union enum input scalar"),lit:Q("true false null")}},proto:{line:["//"],block:["/*","*/"],strings:['"'],kw:Q(Si),namedTypes:!0,kwCats:{ctrl:Q("import rpc returns"),type:Q("message enum service oneof map"),lit:Q("true false")}},html:{block:["<!--","-->"],strings:[],kw:[],special:[{kind:"tag",pattern:"<\\/?[A-Za-z][^>]*>"}]},yaml:{line:["#"],strings:['"',"'"],kw:[],kwCats:{lit:Q("true false null yes no True False Null")},special:[{kind:"meta",pattern:"^(?:---|\\.\\.\\.)[ \\t]*$"},{kind:"key",pattern:"(?<=^[ \\t]*(?:-[ \\t]+)?)[A-Za-z_][\\w.-]*(?=[ \\t]*:(?:[ \\t]|$))"},{kind:"deco",pattern:"(?<=[:\\s-][ \\t]*)[&*][A-Za-z_][\\w-]*"},{kind:"str",pattern:`(?<=:[ \\t]+|^[ \\t]*-[ \\t]+)(?!['"#&*|>\\[{]|(?:true|false|null|yes|no|True|False|Null|~|[-+]?\\d[\\d_.]*)[ \\t]*(?:#|$))[^\\n#]*[^\\s#]`}]},toml:{line:["#"],strings:['"',"'"],kw:[],kwCats:{lit:Q("true false")},special:[{kind:"section",pattern:"^\\[[^\\]\\n]+\\]"},{kind:"key",pattern:"^[ \\t]*[A-Za-z_][\\w.-]*(?=[ \\t]*=)"}]},diff:{strings:[],kw:[],special:[{kind:"meta",pattern:"^(?:@@|diff |index |\\+\\+\\+ |--- )[^\\n]*"},{kind:"add",pattern:"^\\+[^\\n]*"},{kind:"del",pattern:"^-[^\\n]*"}]},dockerfile:{line:["#"],strings:['"',"'"],vars:!0,kw:Q("FROM RUN CMD COPY ADD WORKDIR ENV ARG EXPOSE USER ENTRYPOINT VOLUME LABEL HEALTHCHECK SHELL STOPSIGNAL ONBUILD")},makefile:{line:["#"],strings:['"',"'"],vars:!0,kw:Q("include define endef ifeq ifneq ifdef ifndef else endif export override private"),special:[{kind:"key",pattern:"^[A-Za-z0-9_./%-]+(?=[ \\t]*:)"}]},plain:{strings:[],kw:[]}},Hi={sh:"shell",bash:"shell",zsh:"shell",fish:"shell",js:"js",mjs:"js",cjs:"js",ts:"js",tsx:"js",jsx:"js",vue:"js",svelte:"js",py:"py",rb:"py",go:"go",rs:"rs",java:"cstyle",kt:"cstyle",swift:"cstyle",c:"cstyle",cpp:"cstyle",h:"cstyle",cs:"cstyle",php:"cstyle",css:"css",scss:"css",less:"css",ini:"cfg",conf:"cfg",env:"cfg",gitignore:"cfg",sql:"sql",diff:"diff",patch:"diff",dockerfile:"dockerfile",containerfile:"dockerfile",makefile:"makefile",jsonc:"jsonc",graphql:"graphql",gql:"graphql",proto:"proto",html:"html",htm:"html",xml:"html",yaml:"yaml",yml:"yaml",toml:"toml",json:"json",json5:"json",geojson:"json",http:"http",md:"md",mdx:"md",markdown:"md"},Ai={javascript:"js",typescript:"ts",node:"js",python:"py",python3:"py",py3:"py",ruby:"rb",shell:"sh",shellscript:"sh",console:"sh",terminal:"sh",ps:"sh",golang:"go",rust:"rs",kotlin:"kt",csharp:"cs","c++":"cpp","c#":"cs",objc:"c",postgres:"sql",postgresql:"sql",psql:"sql",mysql:"sql",sqlite:"sql",plpgsql:"sql",https:"http",rest:"http",svg:"xml",docker:"dockerfile",make:"makefile",dotenv:"env",properties:"ini",cfg:"ini",patch:"diff"};function rt(e){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Pi(e){let t=[];if(e.block&&t.push({kind:"cmt",pattern:`${rt(e.block[0])}[\\s\\S]*?(?:${rt(e.block[1])}|(?![\\s\\S]))`}),e.line?.length){let r=e.line.map(rt).join("|");t.push({kind:"cmt",pattern:`(?:${r})[^\\n]*`})}e.regexLiterals&&t.push({kind:"regex",pattern:String.raw`(?:(?<=^)|(?<=[=(,:;!&|?{}\n][ \t]{0,16})|(?<=\breturn[ \t]{1,16}))/(?:\\.|[^/\\\n])+/[dgimsuvy]*`}),t.push(...e.special??[]);for(let r of e.strRules??[])t.push({kind:"str",pattern:r});for(let r of e.strings??[]){let a=r==="`"&&e.tickML?"(?:\\\\.|[^`\\\\])*(?:`|$)":`(?:\\\\.|[^${rt(r)}\\\\\\n])*(?:${rt(r)}|\\n|$)`;t.push({kind:"str",pattern:`${rt(r)}${a}`})}return e.vars&&t.push({kind:"var",pattern:"\\$\\{[^}\\n]*\\}?|\\$[\\w@#?!*-]+"}),e.deco&&t.push({kind:"deco",pattern:"@[A-Za-z_][\\w.]*"}),e.prose||t.push({kind:"num",pattern:"\\b(?:0[xX][0-9a-fA-F_]+|0[bB][01_]+|0[oO][0-7_]+|\\d[\\d_]*(?:\\.\\d[\\d_]*)?(?:[eE][+-]?\\d+)?)\\b"}),t.push({kind:"word",pattern:"[A-Za-z_$][\\w$]*"}),t}function Oi(e){let t=[],r=e.map((a,i)=>(t[i]=a.kind,`(?<g${i}>${a.pattern})`));return{re:new RegExp(r.join("|"),"gm"),kinds:t}}var Di={cmt:"tok-cmt",str:"tok-str",var:"tok-var",num:"tok-num",deco:"tok-deco",regex:"tok-regex",tag:"tok-type",key:"tok-key",section:"tok-section",add:"tok-add",del:"tok-del",meta:"tok-cmt"};function Ea(e,t){let r=t.toLowerCase(),a=Hi[Ai[r]??r]??"plain",i=Ci[a];if(a==="plain")return h(e);if(a==="html"){let s=/(<(style|script)\b[^>]*>)([\s\S]*?)(<\/\2\s*>)/gi;if(s.test(e)){s.lastIndex=0;let l="",c=0;for(let u of e.matchAll(s))l+=Ht(e.slice(c,u.index)+u[1],i),l+=Ea(u[3],u[2].toLowerCase()==="style"?"css":"js"),l+=Ht(u[4],i),c=u.index+u[0].length;return l+Ht(e.slice(c),i)}}return Ht(e,i)}function Ht(e,t){let r=bi(t),{re:a,kinds:i}=Oi(Pi(t)),s="",l=0,c;for(;(c=a.exec(e))!==null;){s+=h(e.slice(l,c.index)),l=c.index+c[0].length;let u=c.groups??{},x;for(let y=0;y<i.length;y++)if(u[`g${y}`]!==void 0){x=i[y];break}let k=h(c[0]);if(x==="word"){let y=e.slice(Math.max(0,c.index-32),c.index),$=/\b(?:function|def|func|fn)\s+$/.test(y),q=/^\s*\(/.test(e.slice(l,l+12)),F=t.namedTypes&&/^[A-Z]/.test(c[0])&&/(?:\bnew|\bextends|\bimplements|[:<,])\s*$/.test(y),f=r.get(t.caseless?c[0].toLowerCase():c[0])??($||q?"tok-fn":F?"tok-type":void 0);s+=f?`<span class="${f}">${k}</span>`:k}else x?s+=`<span class="${Di[x]}">${k}</span>`:s+=k;c[0].length===0&&a.lastIndex++}return s+=h(e.slice(l)),s}function Ni(e){let t=[],r=[],a="",i=/<span[^>]*>|<\/span>|\n|[^<\n]+|</g;for(let s of e.match(i)??[])s===`
`?(t.push(a+"</span>".repeat(r.length)),a=r.join("")):s.startsWith("<span")?(r.push(s),a+=s):(s==="</span>"&&r.pop(),a+=s);return t.push(a),t}function ji(e){let t=Ni(e);return t.map((r,a)=>`<span class="fe-md-l">${r}${a<t.length-1?`
`:""}</span>`).join("")}function sr(e){return/^\s*(javascript|data|vbscript):/i.test(e)}function Ta(e){let t=e.replace(/:\d+(?::\d+)?$/,"");return oa(t)}var De="";var za=e=>!!De&&(e===De||e.startsWith(De+"/")),Ca=e=>ia(e)?za(decodeURIComponent(e.slice(na().length))):/^https?:/i.test(e);function Pt(e,t){if(za(t))return Ta(t);if(!e||/^[a-z][a-z0-9+.-]*:/i.test(t)||t.startsWith("//")||t.startsWith("#"))return t;try{return new URL(t,e).href}catch{return t}}var Ha=new Set(["div","span","p","br","hr","img","a","strong","em","b","i","u","s","code","pre","center","sub","sup","details","summary","kbd","picture","source","h1","h2","h3","h4","h5","h6","ul","ol","li","table","thead","tbody","tr","th","td","blockquote"]),qi=new Set(["src","href","alt","title","width","height","align","colspan","rowspan","start"]),Ri=new Set(["open","reversed"]),Aa=new Set(["br","hr","img","source"]);function Pa(e,t=""){let r=new DOMParser().parseFromString(e,"text/html"),a=i=>{if(i.nodeType===Node.TEXT_NODE)return h(i.textContent??"");if(i.nodeType!==Node.ELEMENT_NODE)return"";let s=i,l=s.tagName.toLowerCase(),c=Array.from(s.childNodes).map(a).join("");if(!Ha.has(l))return c;let u="";for(let x of Array.from(s.attributes)){if(Ri.has(x.name)){u+=` ${x.name}`;continue}if(!qi.has(x.name))continue;let k=x.value;if(x.name==="src"||x.name==="href"){if(sr(k))continue;k=Pt(t,k)}u+=` ${x.name}="${h(k)}"`}return l==="a"&&Ca(Pt(t,s.getAttribute("href")??""))&&(u+=' target="_blank" rel="noopener"'),Aa.has(l)?`<${l}${u}>`:`<${l}${u}>${c}</${l}>`};return Array.from(r.body.childNodes).map(a).join("")}function mt(e,t="",r={}){let a=[],i="",s=0;for(let c=0;c<e.length;c++){if(e[c]==="`"){let F=c;for(;e[F]==="`";)F++;let f=F-c;s?s===f&&(s=0):s=f,i+=e.slice(c,F),c=F-1;continue}if(e[c]!=="<"||s||r.html===!1||!/^<\/?[a-z][\w-]*\b/i.test(e.slice(c))){i+=e[c];continue}let u=c+1,x="";for(;u<e.length;u++)if(x)e[u]===x&&(x="");else if(e[u]==='"'||e[u]==="'")x=e[u];else if(e[u]===">")break;if(u===e.length){i+=e[c];continue}let k=e.slice(c,u+1),y=k.match(/^<\/?([a-z][\w-]*)/i)[1].toLowerCase();if(!Ha.has(y)){i+=k,c=u;continue}let $=Pa(k.startsWith("</")?`<${y}></${y}>`:`${k}${Aa.has(y)?"":`</${y}>`}`,t),q=k.startsWith("</")?`</${y}>`:$.slice(0,$.indexOf(">")+1);a.push(q),i+=`\uE000${a.length-1}\uE001`,c=u}let l=h(i);return l=l.replace(/`([^`]+)`/g,"<code>$1</code>"),l=l.replace(/!\[([^\]]*)\]\(([^)\s]+?)\)/g,(c,u,x)=>sr(x)?u:`<img src="${Pt(t,x)}" alt="${u}" loading="lazy">`),l=l.replace(/\[([^\]]+)\]\(([^)\s]+?)\)/g,(c,u,x)=>{if(sr(x))return u;let k=Pt(t,x);return`<a href="${k}"${Ca(k)?' target="_blank" rel="noopener"':""}>${u}</a>`}),l=l.replace(/&lt;((?:https?|file):\/\/[^\s<>]+?)&gt;/gi,"$1"),l=l.replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>"),l=l.replace(/(^|[\s(])\*([^*\s][^*]*)\*/g,"$1<em>$2</em>"),l=l.split(/(<code>[\s\S]*?<\/code>|<[^>]+>|\b(?:https?|file):\/\/\S+)/).map((c,u)=>u%2?c:c.replace(/(^|[^\w])__([^_\s][^_]*?)__(?!\w)/g,"$1<strong>$2</strong>").replace(/(^|[^\w])_([^_\s][^_]*?)_(?!\w)/g,"$1<em>$2</em>")).join(""),l=l.replace(/~~([^~]+)~~/g,"<del>$1</del>"),l.replace(/\uE000(\d+)\uE001/g,(c,u)=>a[Number(u)])}var At=/\b(?:https?|file):\/\/[^\s<>"'`]+/gi;function Ii(e){let t=e.replace(/[.,;:!?*_]+$/,"");for(let[r,a]of[["(",")"],["[","]"]])for(;t.endsWith(a)&&t.split(r).length<t.split(a).length;)t=t.slice(0,-1).replace(/[.,;:!?*_]+$/,"");return t}function _i(e){let t=document.createTreeWalker(e,NodeFilter.SHOW_TEXT),r=[];for(;t.nextNode();)r.push(t.currentNode);for(let a of r){if(a.parentElement?.closest("a, pre, svg, style, script"))continue;let i=a.textContent||"";if(At.lastIndex=0,!At.test(i))continue;At.lastIndex=0;let s=document.createDocumentFragment(),l=0;for(let c of i.matchAll(At)){let u=Ii(c[0]),x=c.index??0;s.append(i.slice(l,x));let k=document.createElement("a");k.href=u,k.target="_blank",k.rel="noopener",k.textContent=u,s.append(k),l=x+u.length}s.append(i.slice(l)),a.parentNode?.replaceChild(s,a)}}function Fi(e){if(!(De&&e.includes(De))&&!/(?:https?|file):\/\//i.test(e))return e;let t=document.createElement("template");t.innerHTML=e,_i(t.content);let r=document.createTreeWalker(t.content,NodeFilter.SHOW_TEXT),a=[];for(;r.nextNode();)a.push(r.currentNode);for(let i of a){if(i.parentElement?.closest("a, pre, svg, style, script"))continue;let s=i.textContent||"",l=document.createDocumentFragment(),c=0;for(;c<s.length;){let u=De?s.indexOf(De,c):-1;if(u<0)break;let x=s[u+De.length];if(u&&/[\w/:]/.test(s[u-1])||x&&x!=="/"&&!/\s|[),.;!?]/.test(x)){l.append(s.slice(c,u+1)),c=u+1;continue}let k=u+De.length,y=0,$=u?s[u-1]:"",q=$==='"'||$==="'"?$:$==="<"?">":"",F=i.parentElement?.tagName==="CODE"||!!q;for(;k<s.length;){let v=s[k];if(q&&v===q||!F&&/[\n\r<>"']/.test(v)||!F&&v===")"&&y===0||!F&&v==="]")break;if(v==="("&&y++,v===")"&&y--,!F&&/\s/.test(v)){let T=s.slice(u,k),M=/\/|\.[a-zA-Z0-9_-]{1,15}(?=:\d+|\s|$|[),;!?])/.test(s.slice(k+1,k+100));if(/\/$/.test(T)||/(?:\.[a-zA-Z0-9_-]{1,15}|:\d+(?::\d+)?)$/.test(T)||!M)break}k++}let f=s.slice(u,k);F||(f=f.replace(/[.,;!?]+$/,"")),l.append(s.slice(c,u));let g=document.createElement("a");g.href=Ta(f),g.target="_blank",g.rel="noopener",g.textContent=f,l.append(g),c=u+f.length}c&&(l.append(s.slice(c)),i.parentNode?.replaceChild(l,i))}return t.innerHTML}function Bi(e,t){let r=e.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu,"").replace(/\s/g,"-")||"section",a=t.get(r)??0;return t.set(r,a+1),a&&(r+="-"+a),r}var Wi={NOTE:"Note",TIP:"Tip",IMPORTANT:"Important",WARNING:"Warning",CAUTION:"Caution"},ht=/^(\s*)([-*+]|\d{1,9}[.)])(?:\s+(.*)|\s*)$/;function Ki(e){let t=[],r=a=>a.trim().replace(/^(["'])(.*)\1$/,"$2");for(let a of e){let i=/^([\w.-]+)\s*:\s*(.*)$/.exec(a),s=/^\s+-\s+(.*)$/.exec(a),l=t[t.length-1];if(i){let c=i[2].trim(),u=/^\[(.*)\]$/.exec(c);t.push(u?{key:i[1],value:"",items:u[1].split(",").map(r).filter(Boolean)}:{key:i[1],value:r(c)})}else s&&l?(l.items??=[]).push(r(s[1])):/^\s+\S/.test(a)&&l&&!l.items&&(l.value=(/^[|>][-+]?$/.test(l.value)?"":l.value+" ")+a.trim())}return t}var Vi=/^(~\/|\.{1,2}\/|\/)?[\w@.-]+(\/[\w@.-]+)*\/?$/,Oa=e=>Vi.test(e)&&!/^\d/.test(e)&&(e.includes("/")||/\.[a-z][\w]{0,5}$/i.test(e));function La(e,t){return sa(e)?`<time datetime="${h(e.trim())}">${h(ct(e.trim()))}</time>`:Oa(e)?`<span class="fe-fm-path" data-fm-path="${h(e)}">${h(e)}</span>`:mt(e,t)}function Ke(e,t="",r=!1,a=!1){let i=e.replace(/\r\n/g,`
`).split(`
`),s=[],l=[],c=new Map,u=new Map,x=i.map((v,T)=>T+1);if(!r){let v=!1,T=[];i=i.filter((M,S)=>{/^ {0,3}(`{3,}|~{3,})/.test(M)&&(v=!v);let z=!v&&M.match(/^\[\^([^\]\s]+)\]:\s*(.*)$/);return z?(u.set(z[1],z[2]),!1):(T.push(S+1),!0)}),x=T}let k=!r&&!a,y=(v,T)=>{if(!k)return;let M=x[v]??v+1,S=x[Math.max(v,$-1)]??$;for(let z=T;z<s.length;z++)/^<[^>]* data-sl=/.test(s[z])||(s[z]=s[z].replace(/^(<[a-z][a-z0-9]*\b[^>]*?)>/,`$1 data-sl="${M}-${S}">`))},$=0;if(!r&&i[0]==="---"){let v=i.slice(1,60).findIndex(T=>T==="---");if(v>=0){let T=Ki(i.slice(1,v+1));T.length&&s.push(`<dl class="fe-md-fm" data-fm-base="${h(t)}">${T.map(M=>`<dt>${h(M.key)}</dt><dd>${M.items?`<span class="fe-fm-items">${M.items.map(S=>Oa(S)?`<span class="fe-fm-item">${La(S,t)}</span>`:`<span class="fe-fm-item chip" data-size="sm" data-tone="quiet"><span>${h(S)}</span></span>`).join("")}</span>`:La(M.value,t)}</dd>`).join("")}</dl>`),$=v+2}}let q=0,F=0,f=()=>{if(!l.length)return;let v=l.map((T,M)=>M<l.length-1&&/( {2,}|\\)$/.test(T)?T.replace(/( {2,}|\\)$/,"")+"\uE002":T.trim()).join(" ");s.push(`<p${k?` data-sl="${x[q]}-${x[F]}"`:""}>${mt(v,t).replace(/\uE002 ?/g,"<br>")}</p>`),l=[]};for(;$<i.length;){let v=i[$],T=$,M=s.length,S=v.match(/^( {0,3})(`{3,}|~{3,})([^\r\n]*)$/);if(S){f();let B=[];$++;let Z=S[2][0],D=S[2].length,Y=S[1].length,I=new RegExp(`^ {0,3}${Z==="`"?"`":"~"}{${D},}\\s*$`);for(;$<i.length&&!I.test(i[$]);)B.push(i[$++].replace(new RegExp(`^ {0,${Y}}`),""));$<i.length&&$++;let W=B.join(`
`),te=S[3].trim().split(/\s+/)[0]||"";te.toLowerCase()==="mermaid"?s.push(`<div class="fe-md-mermaid"><div class="fe-md-mermaid-view"></div><pre class="fe-md-mermaid-source" hidden>${h(W)}</pre></div>`):s.push(`<div class="fe-md-code"><div class="bar fe-md-code-bar" data-inset><span class="fe-md-lang">${h(te||"text")}</span><span class="fe-md-code-acts">${$a}<button type="button" class="btn fe-md-copy" data-icon data-size="sm" title="Copy this block" aria-label="Copy this block">${b.copy}</button></span></div><pre class="fe-md-pre fe-md-lines">${ji(Ea(W,te||"md"))}</pre></div>`),y(T,M);continue}let z=v.match(/^(#{1,6})\s+(.*)$/);if(z){f();let B=z[1].length,Z=Bi(z[2].replace(/[*_`]/g,""),c);s.push(`<h${B} id="${h(Z)}">${mt(z[2],t)}<a class="fe-md-anchor" href="#${h(Z)}" title="Link to this heading"></a></h${B}>`),$++,y(T,M);continue}if(/^\s*<[a-zA-Z!/]/.test(v)){f();let B=[];for(;$<i.length&&!/^\s*$/.test(i[$]);)B.push(i[$++]);s.push(`<div class="fe-md-html">${Pa(B.join(`
`),t)}</div>`),y(T,M);continue}if(l.length===0&&/^\s*(?:\*{3,}|-{3,}|_{3,})\s*$/.test(v)){f(),s.push("<hr>"),$++,y(T,M);continue}if(/^\s*>/.test(v)){f();let B=[];for(;$<i.length&&/^\s*>/.test(i[$]);)B.push(i[$++].replace(/^\s*>\s?/,""));let Z=B[0]?.match(/^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/i);if(Z){let D=Z[1].toUpperCase();s.push(`<div class="fe-md-alert fe-md-alert-${D.toLowerCase()}"><p class="fe-md-alert-title">${Wi[D]}</p>${Ke(B.slice(1).join(`
`),t,!0)}</div>`)}else s.push(`<blockquote>${Ke(B.join(`
`),t,!1,!0)}</blockquote>`);y(T,M);continue}let V=v.match(ht);if(V&&(V[3]!==void 0||l.length===0)){f();let B=V[1].length,Z=/\d/.test(V[2]),D=[],Y=!1;for(;$<i.length;){let W=i[$].match(ht);if(!W||W[1].length!==B||/\d/.test(W[2])!==Z)break;let te=W[1].length+W[2].length+1,G=[W[3]??""];for($++;$<i.length;){let w=i[$];if(/^\s*$/.test(w)){let H=i.slice($+1).find(J=>!/^\s*$/.test(J));if(H!==void 0&&H.match(/^\s*/)[0].length>=te){G.push(""),$++,Y=!0;continue}break}let E=w.match(/^\s*/)[0].length;if(E>=te||E>B&&ht.test(w)){G.push(w.slice(Math.min(E,te))),$++;continue}if(!ht.test(w)&&G[G.length-1]!==""&&!/^\s*(#|>|```|~~~|\|)/.test(w)){G.push(w.trim()),$++;continue}break}let re=G[0].match(/^\[( |x|X)\]\s+(.*)$/);re&&(G[0]=re[2]);let j=Ke(G.join(`
`),t,!0),ae=j.match(/^<p>([\s\S]*?)<\/p>(\n?[\s\S]*)$/);ae&&!Y&&(j=ae[1]+ae[2]),D.push(re?`<li class="fe-task"><input type="checkbox" disabled${re[1]===" "?"":" checked"}> ${j}</li>`:`<li>${j}</li>`),$<i.length&&/^\s*$/.test(i[$])&&i[$+1]?.match(ht)?.[1].length===B&&($++,Y=!0)}let I=Z?parseInt(V[2],10):1;s.push(Z?`<ol${I!==1?` start="${I}"`:""}>${D.join("")}</ol>`:`<ul>${D.join("")}</ul>`),y(T,M);continue}if(v.includes("|")&&$+1<i.length&&/^\s*\|?[\s:|-]+\|[\s:|-]*\s*$/.test(i[$+1])){f();let B=Y=>{let I=[],W="",te=0;for(let G=0;G<Y.length;G++){if(Y[G]==="\\"&&Y[G+1]==="|"){W+="|",G++;continue}if(Y[G]==="`"){let re=G;for(;Y[re]==="`";)re++;let j=re-G;te?te===j&&(te=0):te=j,W+=Y.slice(G,re),G=re-1;continue}if(Y[G]==="|"&&!te){I.push(W),W="";continue}W+=Y[G]}return I.push(W),/^\s*\|/.test(Y)&&I.shift(),/\|\s*$/.test(Y)&&!/\\\|\s*$/.test(Y)&&I.pop(),I.map(G=>mt(G.trim(),t))},Z=B(v);$+=2;let D=[];for(;$<i.length&&i[$].includes("|");)D.push(B(i[$++]));s.push(`<div class="fe-md-tablewrap">${$a}<table class="fe-md-table fe-rz"><thead><tr>${Z.map(Y=>`<th>${Y}${ka}</th>`).join("")}</tr></thead><tbody>${D.map(Y=>`<tr>${Array.from({length:Z.length},(I,W)=>`<td>${Y[W]??""}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`),y(T,M);continue}if(/^\s*$/.test(v)){f(),$++;continue}l.length||(q=$),F=$,l.push(v.replace(/^\s+/,"")),$++}if(f(),r)return s.join(`
`);let g=s.join(`
`);if(u.size){let v=[];g=g.replace(/\[\^([^\]\s]+)\]/g,(M,S)=>{if(!u.has(S))return M;v.includes(S)||v.push(S);let z=v.indexOf(S)+1;return`<sup class="fe-md-fnref"><a href="#fn-${h(S)}" id="fnref-${h(S)}">${z}</a></sup>`});let T=[...v,...[...u.keys()].filter(M=>!v.includes(M))];g+=`<section class="fe-md-footnotes"><ol>${T.map(M=>`<li id="fn-${h(M)}">${mt(u.get(M),t)} <a href="#fnref-${h(M)}" class="fe-md-fnback" title="Back to the text">\u21A9</a></li>`).join("")}</ol></section>`}return Fi(`<div class="fe-md">${g}</div>`)}var Gi="bfb-kv-migrated",Ui="bfb-strip-v2:",dr=new Map,lr=new Map,Ot=null,Yi=[];function cr(e){Yi.push(e),Ot||window.addEventListener("storage",t=>{t.key&&Ji(t.key)&&e(t.key)})}var Ji=e=>e.startsWith("bfb-")&&!e.startsWith(Ui)&&e!==Gi;function pr(e){if(!Ot)try{return localStorage.getItem(e)}catch{return null}return dr.get(e)??null}function Na(e,t){if(!Ot){try{localStorage.setItem(e,t)}catch{}return}if(dr.get(e)===t)return;dr.set(e,t),lr.set(e,[...lr.get(e)??[],t]);let r=()=>lr.delete(e);try{Zi(Ot.set({[e]:t}).catch(r))}catch{r()}}var Da=new Set;function Zi(e){Da.add(e),e.finally(()=>Da.delete(e))}var Xi="bfb-view",qa="bfb-theme",Qi="bfb-palette",eo=["slate","violet","sand","ink","ocean","forest","ember","nord","mocha","solar","grove","velvet","coral","neon","matcha","plum"],to="bfb-density",ro="bfb-show-hidden";var ao="bfb-settings-v1";var ja={showSidebar:!0,dateFormat:"short",terminalApp:"ghostty",terminalCmd:"",excludedFileExtensions:["pdf","html","htm"]};var no=new WeakMap,io=e=>Object.fromEntries(Object.entries(e).map(([t,r])=>[t,JSON.stringify(r)]));function oo(){try{return{...ja,...JSON.parse(pr(ao)??"{}")}}catch{return{...ja}}}var so=new Set;function Ra(){let e=oo();return no.set(e,io(e)),so.add(new WeakRef(e)),e}function lo(e){try{return sessionStorage.getItem(e)}catch{return null}}function co(e,t){try{sessionStorage.setItem(e,t)}catch{}}function ut(e,t,r,a="profile"){let i=a==="tab";return{get:()=>t(i?lo(e):pr(e)),set:s=>{let l=r(s);i?co(e,l):Na(e,l)},onChange:s=>{i||cr(l=>{l===e&&s()})}}}var je=(e,t="",r)=>ut(e,a=>a??t,a=>a,r),fr=(e,t,r)=>ut(e,a=>t.includes(a??"")?a:r,a=>a),vt=(e,t,r="1",a="0")=>ut(e,i=>i===r?!0:i===a?!1:t,i=>i?r:a);function qe(e,t,r=()=>!0,a){let i=()=>JSON.parse(JSON.stringify(t));return ut(e,s=>{if(s===null)return i();try{let l=JSON.parse(s);return r(l)?l:i()}catch{return i()}},s=>JSON.stringify(s),a)}var po=(e,t,r=Number.isFinite)=>ut(e,a=>{let i=parseInt(a??"");return r(i)?i:t},a=>String(a)),ul=je(Xi,"details"),vl=fr(Qi,eo,"slate"),bl=po(to,3,e=>e>=1&&e<=5);var xl=vt(ro,!1,"true","false"),wl=vt("bfb-dirs-first-v1",!1);var at=class extends Error{constructor(r,a){super(a);this.code=r;this.name="FileFetchError"}};function Ia(e){return new Promise((t,r)=>{let a=new XMLHttpRequest;a.open("GET",e),a.onload=()=>t(a.responseText),a.onerror=()=>r(new Error("XHR error")),a.send()})}function _a(e){return new Promise(t=>{chrome.runtime.sendMessage({type:"bfb-fetch",url:e},r=>{chrome.runtime.lastError||!r?t(null):t(r)})})}var Fa=e=>new Promise(t=>setTimeout(t,e));async function Ba(e,t=3,r=150){let a=new URL(e,location.href).href;for(let i=0;i<t;i++){if(!chrome.runtime?.id)throw new at("context-invalidated","extension reloaded under this page");let s;try{s=await _a(a)}catch(l){throw new at("context-invalidated",String(l))}if(s===null){await Fa(r*(i+1));continue}return s.ok?s.text:Ia(a).catch(()=>{throw new at("read-failed",s.error||"read failed")})}return Ia(a).catch(()=>{throw new at("read-failed","no reply from the extension worker")})}async function Wa(e){let t=new URL(e,location.href).href;for(let r=0;r<2;r++){if(!chrome.runtime?.id)return!1;let a;try{a=await _a(t)}catch{return!1}if(a)return a.ok;await Fa(150)}return!1}var Ee=class extends Error{constructor(r,a){super(a);this.code=r;this.name="NotesError"}},fo="com.better_file_browser.notes";function ee(e){return new Promise((t,r)=>{try{chrome.runtime.sendMessage({type:"bfb-native-oneshot",host:fo,payload:e},a=>{if(chrome.runtime.lastError||!a)return r(new Ee("unavailable",chrome.runtime.lastError?.message||"no reply"));if(!a.ok)return r(new Ee("unavailable",a.error||"notes host not installed"));let i=a.response;if(i.t==="error")return r(new Ee(i.code,i.message));t(i)})}catch(a){r(new Ee("unavailable",String(a)))}})}async function go(e,t){for(let r=0;;r++){let a=[],i=-1,s=0,l=!1;for(;s!=null;){let c=await ee({op:"fileRead",root:e,rel:t,offset:s});if(i!==-1&&c.mtime!==i){l=!0;break}i=c.mtime,a.push(c.text),s=c.next}if(!l)return{text:a.join(""),mtime:i};if(r>=3)throw new Ee("notes_io","the file kept changing while it was read")}}var gr={stat:e=>ee({op:"stat",root:e}),list:e=>ee({op:"list",root:e}).then(t=>t.notes),read:(e,t)=>ee({op:"read",root:e,rel:t}),write:(e,t,r,a)=>ee({op:"write",root:e,rel:t,text:r,expectMtime:a}),create:(e,t,r="")=>ee({op:"create",root:e,rel:t,text:r}),rename:(e,t,r)=>ee({op:"rename",root:e,rel:t,to:r}),writeBinary:(e,t,r)=>ee({op:"writeBinary",root:e,rel:t,base64:r}),delete:(e,t)=>ee({op:"delete",root:e,rel:t}),trashList:e=>ee({op:"trashList",root:e}).then(t=>t.notes),restore:(e,t,r)=>ee({op:"restore",root:e,trashed:t,to:r}),purge:(e,t)=>ee({op:"purge",root:e,trashed:t}),piShow:(e,t)=>ee({op:"piShow",root:e,rel:t}),pick:(e,t)=>ee({op:"pick",start:e,kind:t}).then(r=>r.root),home:()=>ee({op:"home"}).then(e=>e.home),history:(e,t)=>ee({op:"history",root:e,rel:t}).then(r=>r),version:(e,t,r)=>ee({op:"version",root:e,rel:t,sha:r}),search:(e,t)=>ee({op:"search",root:e,query:t}).then(r=>r.hits),fileRead:go,fileStat:(e,t)=>ee({op:"fileStat",root:e,rel:t}),commentsRead:(e,t)=>ee({op:"commentsRead",root:e,rel:t}),commentsWrite:(e,t,r)=>ee({op:"commentsWrite",root:e,rel:t,ops:r}),dpPages:()=>ee({op:"dpPages"}).then(e=>e.pages??[]),directionsDocs:()=>ee({op:"directionsDocs"}).then(e=>e.docs??[]),dp:(e,t,r)=>ee({op:"dp",verb:e,slug:t,payload:r}).then(a=>a.result),docsIndex:()=>ee({op:"docsIndex"}).then(e=>e.docs??[]),people:()=>ee({op:"people"}).then(e=>e.peers??[]),sendThread:(e,t,r,a)=>ee({op:"sendThread",root:e,rel:t,thread:r,to:a}),phone:(e="status")=>ee({op:"phone",action:e}),commentsSearch:e=>ee({op:"commentsSearch",query:e}).then(t=>t.hits??[]),syncState:e=>ee({op:"syncState",root:e}),savedList:e=>ee({op:"savedList",root:e}),savedSync:(e,t)=>ee({op:"savedSync",root:e,...t}),services:()=>ee({op:"services"}).then(e=>e.services??[]),service:(e,t)=>ee({op:"service",name:e,action:t}),phoneSeed:e=>ee({op:"phoneSeed",kv:e}),fileWrite:(e,t,r,a)=>ee({op:"fileWrite",root:e,rel:t,text:r,expectMtime:a})};var Ka={text:e=>Ba(e),exists:Wa,dp:gr.dp,server:"http://127.0.0.1:5106"},Te=()=>Ka;function Va(e){Ka=e}var ze=[{id:"palette",group:"Anywhere",title:"Command palette",keys:["\u2318K"],own:!0,over:!0},{id:"keys",group:"Anywhere",title:"Keyboard map",keys:["?"],own:!0,over:!0},{id:"settings",group:"Anywhere",title:"Settings",keys:[","],own:!0,over:!0},{id:"hints",group:"Anywhere",title:"Show keys on screen",keys:["hold \u2325"],own:!0,over:!0,fixed:!0},{id:"area-next",group:"Anywhere",title:"Next area",keys:["F6","\u2303`"],own:!0,over:!0},{id:"area-prev",group:"Anywhere",title:"Previous area",keys:["\u21E7F6","\u2303\u21E7`"],own:!0,over:!0},{id:"sidebar",group:"Anywhere",title:"Sidebar on or off",keys:["\\"],own:!0,over:!0},{id:"theme",group:"Anywhere",title:"Dark or light",keys:["\u21E7L"],own:!0,over:!0},{id:"feedback",group:"Anywhere",title:"File feedback",keys:["\u21E7F"],own:!0,over:!0},{id:"esc",group:"Anywhere",title:"Close, or step back",keys:["Esc"],fixed:!0},{id:"up",group:"Go",title:"Parent folder",keys:["\u232B","\u2318\u2191","h"],own:!0,over:["\u2318\u2191"]},{id:"home",group:"Go",title:"Home",keys:["g h","e 0"],own:!0,over:!0},{id:"path",group:"Go",title:"Type a path",keys:["l"],own:!0},{id:"goto-bg",group:"Go",title:"Open the typed path as a background tab",keys:["\u2325\u21A9"],scope:"goto",own:!0,field:!0},{id:"open-pick",group:"Go",title:"Open a file or folder",keys:["o"],own:!0},{id:"save",group:"Go",title:"Save or unsave folder",keys:["b"],own:!0},{id:"terminal",group:"Go",title:"Terminal here",keys:["`"],own:!0},{id:"terminal-copy",group:"Go",title:"Copy terminal command",keys:["\u21E7`"],own:!0},{id:"to-listing",group:"Go",title:"Focus the listing",keys:["g l"],own:!0},{id:"area-leave",group:"Go",title:"Close the sidebar over the page, or go back to the listing",keys:["Esc"],own:!0,over:!0,fixed:!0},{id:"crumb-menu",group:"Go",title:"Folder menu of a path crumb",keys:["\u2193"],scope:"bar",own:!0},{id:"to-sidebar",group:"Go",title:"Focus the sidebar",keys:["g s"],own:!0},{id:"to-tabs",group:"Go",title:"Focus the tabs",keys:["g t"],own:!0},{id:"to-toolbar",group:"Go",title:"Focus the toolbar",keys:["g b"],own:!0},{id:"to-path",group:"Go",title:"Focus the path bar",keys:["g p"],own:!0},{id:"lens-home",group:"Go",title:"Home",keys:["g 0"],own:!0},{id:"lens-places",group:"Go",title:"Places",keys:["g 1"],own:!0},{id:"lens-saved",group:"Go",title:"Saved",keys:["g 2"],own:!0},{id:"lens-notes",group:"Go",title:"Notes",keys:["g 3"],own:!0},{id:"lens-recent",group:"Go",title:"History",keys:["g 4"],own:!0},{id:"lens-search",group:"Go",title:"Search",keys:["g 5"],own:!0},{id:"lens-ask",group:"Go",title:"Ask",keys:["g 6"],own:!0},{id:"lens-docs",group:"Go",title:"Comments",keys:["g 7"],own:!0},{id:"lens-dp",group:"Go",title:"Decisions",keys:["g 8"],own:!0},{id:"move",group:"Listing",title:"Move",keys:["\u2191","\u2193","k","j"],scope:"listing",own:!0,slots:["Up","Down","Up","Down"]},{id:"extend-up",group:"Listing",title:"Select upward",keys:["\u21E7\u2191"],scope:"listing",own:!0},{id:"extend-down",group:"Listing",title:"Select downward",keys:["\u21E7\u2193"],scope:"listing",own:!0},{id:"first",group:"Listing",title:"First item",keys:["Home","g g"],scope:"listing",own:!0},{id:"last",group:"Listing",title:"Last item",keys:["End","\u21E7G"],scope:"listing",own:!0},{id:"page-up",group:"Listing",title:"Page up",keys:["PgUp"],scope:"listing",own:!0},{id:"list-rename",group:"Listing",title:"Rename the file",keys:["F2"],scope:"listing",own:!0},{id:"page-down",group:"Listing",title:"Page down",keys:["PgDn"],scope:"listing",own:!0},{id:"open",group:"Listing",title:"Open",keys:["\u21A9"],scope:"listing",own:!0},{id:"open-bg",group:"Listing",title:"Keep as a background tab",keys:["\u2325\u21A9"],scope:"listing",own:!0},{id:"open-chrome",group:"Listing",title:"Open in a Chrome tab",keys:["\u2318\u21A9"],scope:"listing",own:!0},{id:"look",group:"Listing",title:"Preview",keys:["Space"],scope:"listing",own:!0},{id:"tree-open",group:"Listing",title:"Expand folder (Tree)",keys:["\u2192"],scope:"tree",own:!0},{id:"tree-close",group:"Listing",title:"Collapse folder (Tree)",keys:["\u2190"],scope:"tree",own:!0},{id:"menu",group:"Listing",title:"Item menu",keys:["x","\u21E7F10"],scope:"listing",own:!0},{id:"select-all",group:"Listing",title:"Select all",keys:["\u2318A"],scope:"listing",own:!0},{id:"copy-paths",group:"Listing",title:"Copy selected paths",keys:["\u2318C"],scope:"listing",own:!0},{id:"copy-path",group:"Listing",title:"Copy path",keys:["y"],scope:"listing",own:!0},{id:"copy-name",group:"Listing",title:"Copy name",keys:["\u21E7Y"],scope:"listing",own:!0},{id:"filter",group:"Listing",title:"Filter",keys:["/","\u2318F"],own:!0},{id:"new-note",group:"Listing",title:"New note",keys:["n"],own:!0},{id:"new-note-path",group:"Listing",title:"New note and copy its path",keys:[],own:!0},{id:"new-note-clip",group:"Listing",title:"New note from the clipboard",keys:[],own:!0},{id:"view-details",group:"View",title:"Details",keys:["v d"],own:!0},{id:"view-list",group:"View",title:"List",keys:["v l"],own:!0},{id:"view-tree",group:"View",title:"Tree",keys:["v t"],own:!0},{id:"view-tiles",group:"View",title:"Tiles",keys:["v i"],own:!0},{id:"view-icons",group:"View",title:"Large icons",keys:["v g"],own:!0},{id:"view-gallery",group:"View",title:"Gallery",keys:["v s"],own:!0},{id:"sort-name",group:"View",title:"Sort by name",keys:["s n"],own:!0},{id:"sort-date",group:"View",title:"Sort by modified",keys:["s m"],own:!0},{id:"sort-size",group:"View",title:"Sort by size",keys:["s z"],own:!0},{id:"sort-type",group:"View",title:"Sort by type",keys:["s t"],own:!0},{id:"sort-rev",group:"View",title:"Reverse the order",keys:["s r"],own:!0},{id:"group",group:"View",title:"Next grouping",keys:["s g"],own:!0},{id:"filter-panel",group:"View",title:"Filter panel",keys:["f"],own:!0},{id:"deep",group:"View",title:"Include subfolders",keys:["\u21E7D"],scope:"listing",own:!0},{id:"hidden",group:"View",title:"Hidden files",keys:["."],own:!0},{id:"zoom-in",group:"View",title:"Less detail, bigger items",keys:["="],own:!0},{id:"zoom-out",group:"View",title:"More detail, smaller items",keys:["-"],own:!0},{id:"zoom-reset",group:"View",title:"Standard detail",keys:["0"],own:!0},{id:"tab-keep",group:"Tabs",title:"Keep this place",keys:["t"],own:!0},{id:"tab-close",group:"Tabs",title:"Close",keys:["w"],own:!0},{id:"tab-pin",group:"Tabs",title:"Pin",keys:["p"],own:!0},{id:"tab-step",group:"Tabs",title:"Previous or next",keys:["[","]"],own:!0,over:!0,slots:["Previous","Next"]},{id:"tab-jump",group:"Tabs",title:"Jump to tab 1 to 9",keys:["e 1\u20269"],own:!0,over:!0,slots:["Tab number"]},{id:"tab-reopen",group:"Tabs",title:"Reopen closed",keys:["\u21E7T"],own:!0},{id:"tab-left",group:"Tabs",title:"Move tab left",keys:["\u21E7["],own:!0},{id:"tab-right",group:"Tabs",title:"Move tab right",keys:["\u21E7]"],own:!0},{id:"tab-list",group:"Tabs",title:"All tabs",keys:["g a"],own:!0},{id:"tab-focus-move",group:"Tabs",title:"Move between tabs",keys:["\u2190","\u2192"],scope:"tabs",fixed:!0},{id:"tab-focus-shift",group:"Tabs",title:"Drag the focused tab",keys:["\u21E7\u2190","\u21E7\u2192"],scope:"tabs",own:!0,slots:["Left","Right"]},{id:"tab-focus-close",group:"Tabs",title:"Close the focused tab",keys:["\u232B"],scope:"tabs",own:!0},{id:"tab-focus-menu",group:"Tabs",title:"Menu of the focused tab",keys:["\u21E7F10"],scope:"tabs",own:!0},{id:"side-move",group:"Sidebar",title:"Move",keys:["\u2191","\u2193"],scope:"sidebar",fixed:!0},{id:"side-lens",group:"Sidebar",title:"Switch lens (on the bar)",keys:["\u2190","\u2192"],scope:"sidebar",fixed:!0},{id:"side-open",group:"Sidebar",title:"Open as a tab",keys:["\u21A9"],scope:"sidebar",fixed:!0},{id:"side-bg",group:"Sidebar",title:"Background tab",keys:["\u2325\u21A9"],scope:"sidebar",own:!0},{id:"side-rename",group:"Sidebar",title:"Rename",keys:["F2"],scope:"sidebar",own:!0},{id:"side-tags",group:"Sidebar",title:"Tags",keys:["#"],scope:"sidebar",fixed:!0},{id:"side-remove",group:"Sidebar",title:"Remove",keys:["\u232B"],scope:"sidebar",own:!0},{id:"side-reorder",group:"Sidebar",title:"Move a Saved or Notes row up or down (\u2325\u2193 on the bar goes into the lens)",keys:["\u2325\u2191","\u2325\u2193"],scope:"sidebar",own:!0,slots:["Up","Down"]},{id:"side-rail",group:"Sidebar",title:"To the lens bar",keys:["\u2190"],scope:"sidebar",own:!0},{id:"side-into",group:"Sidebar",title:"Into the open lens (on the bar)",keys:["\u2325\u2193"],scope:"sidebar",fixed:!0},{id:"side-fold",group:"Sidebar",title:"Fold a group",keys:["Space"],scope:"sidebar",fixed:!0},{id:"lens-filter",group:"Sidebar",title:"Filter this list",keys:["/"],scope:"sidebar",own:!0},{id:"ask-quote",group:"Sidebar",title:"Quote the selection or the part of a chat under the pointer into a chat",keys:["q"],own:!0},{id:"lens-tags",group:"Sidebar",title:"Tag chips",keys:["g #"],own:!0},{id:"side-look",group:"Sidebar",title:"Preview a file",keys:["Space"],scope:"sidebar",own:!0},{id:"side-chrome",group:"Sidebar",title:"Open in a Chrome tab",keys:["\u2318\u21A9"],scope:"sidebar",own:!0},{id:"side-props",group:"Sidebar",title:"Note colour, pin and tags",keys:["#"],scope:"sidebar",own:!0},{id:"pv-close",group:"Preview",title:"Close",keys:["Space","Esc"],scope:"preview",own:!0},{id:"pv-step",group:"Preview",title:"Previous or next file",keys:["\u2191","\u2193","\u2190","\u2192","k","j"],scope:"preview",own:!0,slots:["Previous","Next","Previous","Next","Previous","Next"]},{id:"pv-open",group:"Preview",title:"Open the page",keys:["\u21A9"],scope:"preview",own:!0},{id:"pv-tab",group:"Preview",title:"Keep as a tab",keys:["t"],scope:"preview",own:!0},{id:"pv-list",group:"Preview",title:"Files in this folder",keys:["l"],scope:"preview",own:!0},{id:"pv-dock",group:"Preview",title:"Dock or float",keys:["d"],scope:"preview",own:!0},{id:"pv-copy",group:"Preview",title:"Copy contents",keys:["c"],scope:"preview",own:!0},{id:"pv-ask",group:"Preview",title:"Ask about it",keys:["a"],scope:"preview",own:!0},{id:"fp-raw",group:"File page",title:"Raw or rendered",keys:["r"],scope:"file",own:!0},{id:"fp-line",group:"File page",title:"Scroll a little",keys:["k","j"],scope:"file",own:!0,slots:["Up","Down"]},{id:"fp-ends",group:"File page",title:"Top or end of the file",keys:["g g","\u21E7G"],scope:"file",own:!0,slots:["Top","End"]},{id:"fp-edit",group:"File page",title:"Edit",keys:["e e"],scope:"file",own:!0},{id:"fp-find",group:"File page",title:"Find in file",keys:["/"],scope:"file",own:!0},{id:"fp-comment",group:"File page",title:"Comment on the selection or paragraph",keys:["c"],scope:"file",own:!0},{id:"fp-cm-reply",group:"File page",title:"Reply to the comment",keys:["\u21E7R"],scope:"file",own:!0},{id:"fp-toc",group:"File page",title:"Contents",keys:["\u21E7O"],scope:"file",own:!0},{id:"fp-width",group:"File page",title:"Reading width",keys:["\u21E7W"],scope:"file",own:!0},{id:"fp-comments",group:"File page",title:"Comments panel",keys:["\u21E7C"],scope:"file",own:!0},{id:"fp-copy",group:"File page",title:"Copy the file",keys:["y"],scope:"file",own:!0},{id:"fp-cm-link",group:"File page",title:"Copy a link to the comment",keys:["\u21E7K"],scope:"file",own:!0},{id:"fp-cm-brief",group:"File page",title:"Copy the open comment, or else the comments shown, as a brief for an agent",keys:["\u21E7B"],scope:"file",own:!0},{id:"fp-cm-send",group:"File page",title:"Send the comment to an agent",keys:["\u21E7S"],scope:"file",own:!0},{id:"fp-cm-due",group:"File page",title:"Set a due date on the comment",keys:["\u21E7U"],scope:"file",own:!0},{id:"fp-cm-attach",group:"File page",title:"Change the words the comment sits on",keys:["\u21E7A"],scope:"file",own:!0},{id:"fp-tab",group:"File page",title:"Previous or next part of a file in tabs",keys:["\u2325\u2190","\u2325\u2192"],scope:"file",own:!0,slots:["Previous","Next"]},{id:"fp-cm-step",group:"File page",title:"Previous or next comment",keys:["\u2325\u2191","\u2325\u2193"],scope:"file",own:!0,slots:["Previous","Next"]},{id:"fp-cm-clear",group:"File page",title:"Let go of the comment being looked at or written, or close a floating Contents",keys:["Esc"],scope:"file",own:!0,fixed:!0},{id:"fp-cm-post",group:"File page",title:"Post or reply; with \u21E7, also mark the thread done or reopen it",keys:["\u2318\u21A9","\u2318\u21E7\u21A9"],scope:"file",slots:["Post","Post and close"]},{id:"ed-save",group:"Editor",title:"Save",keys:["\u2318S"],scope:"editor"},{id:"ed-done",group:"Editor",title:"Save and close",keys:["\u2318\u21A9"],scope:"editor"},{id:"ed-bold",group:"Editor",title:"Bold, italic, code",keys:["\u2318B","\u2318I","\u2318E"],scope:"editor",slots:["Bold","Italic","Code"]},{id:"ed-move",group:"Editor",title:"Move line",keys:["\u2325\u2191","\u2325\u2193"],scope:"editor",slots:["Up","Down"]},{id:"ed-dup",group:"Editor",title:"Copy line",keys:["\u2325\u21E7\u2191","\u2325\u21E7\u2193"],scope:"editor",slots:["Up","Down"]},{id:"ed-indent",group:"Editor",title:"Indent",keys:["\u21E5","\u21E7\u21E5"],scope:"editor",fixed:!0},{id:"ed-undo",group:"Editor",title:"Undo, redo",keys:["\u2318Z","\u2318\u21E7Z"],scope:"editor",fixed:!0},{id:"ed-link",group:"Editor",title:"Link",keys:["\u2318K"],scope:"editor"},{id:"ed-more",group:"Editor",title:"Strike, heading, quote, numbered list",keys:["\u2318\u21E7X","\u2318\u21E7H","\u2318\u21E7.","\u2318\u21E77"],scope:"editor",slots:["Strike","Heading","Quote","Numbered list"]},{id:"ed-mode",group:"Editor",title:"Raw, split or rich",keys:["\u2318\u21E7P"],scope:"editor"},{id:"note-rename",group:"Editor",title:"Rename this note",keys:["F2"],scope:"editor",own:!0,field:!0},{id:"note-delete",group:"Editor",title:"Move this note to .trash",keys:["\u2318\u21E7\u232B"],scope:"editor",own:!0,field:!0},{id:"dp-next",group:"Decision page",title:"Next card",keys:["j","\u2193"],scope:"decision",own:!0},{id:"dp-prev",group:"Decision page",title:"Previous card",keys:["k","\u2191"],scope:"decision",own:!0},{id:"dp-first",group:"Decision page",title:"First card",keys:["g","Home"],scope:"decision",own:!0},{id:"dp-last",group:"Decision page",title:"Last card",keys:["\u21E7G","End"],scope:"decision",own:!0},{id:"dp-pick",group:"Decision page",title:"Pick an option of this decision",keys:["1\u20269"],scope:"decision",own:!0,fixed:!0},{id:"dp-agree",group:"Decision page",title:"Agree or disagree with this item",keys:["a"],scope:"decision",own:!0},{id:"dp-note",group:"Decision page",title:"Note on this card",keys:["n"],scope:"decision",own:!0},{id:"dp-notes-all",group:"Decision page",title:"Note fields on every card",keys:["m"],scope:"decision",own:!0},{id:"dp-end-notes",group:"Decision page",title:"Notes for Claude at the end",keys:["\u21E7N"],scope:"decision",own:!0},{id:"dp-flagged",group:"Decision page",title:"Only the cards you changed",keys:["f"],scope:"decision",own:!0},{id:"dp-theme",group:"Decision page",title:"Dark or light",keys:["t"],scope:"decision",own:!0},{id:"dp-panel",group:"Decision page",title:"Show the answer as it will be sent",keys:["p"],scope:"decision",own:!0},{id:"dp-copy",group:"Decision page",title:"Copy the answer",keys:["c"],scope:"decision",own:!0},{id:"dp-submit",group:"Decision page",title:"Send the answer, or replace the one sent",keys:["s","\u2318\u21A9"],scope:"decision",own:!0},{id:"dp-esc",group:"Decision page",title:"Shrink grown pictures, or leave the note you are typing in",keys:["Esc"],scope:"decision",own:!0,field:!0,fixed:!0},{id:"dp-view-step",group:"Decision page",title:"Previous or next picture in the large view",keys:["\u2190","\u2192"],scope:"dialog",own:!0,slots:["Previous","Next"]},{id:"menu-move",group:"Menus and dialogs",title:"Move in a menu",keys:["\u2191","\u2193"],scope:"menu",own:!0,fixed:!0},{id:"menu-pick",group:"Menus and dialogs",title:"Pick",keys:["\u21A9"],scope:"menu",own:!0,fixed:!0},{id:"dlg-tabs",group:"Menus and dialogs",title:"Dialog pages",keys:["[","]"],scope:"dialog",own:!0,slots:["Previous","Next"]},{id:"dlg-fields",group:"Menus and dialogs",title:"Next control",keys:["\u21E5"],scope:"dialog",fixed:!0},{id:"dlg-choice",group:"Menus and dialogs",title:"Change a choice",keys:["\u2190","\u2192"],scope:"dialog",fixed:!0}];var ho="bfb-keys-v1",mo=e=>!!e&&typeof e=="object"&&!Array.isArray(e)&&Object.values(e).every(t=>Array.isArray(t)&&t.every(r=>typeof r=="string")),_l=qe(ho,{},mo),uo=new Map(ze.map(e=>[e.id,[...e.keys]])),vo=new Map(ze.map(e=>[e.id,[...e.keys]])),Fl=new Map(ze.map(e=>[e.id,e])),bo="1\u20269",hr=e=>uo.get(e)??[],Dt=e=>vo.get(e)??[],xo=e=>Dt(e).join(`
`)!==hr(e).join(`
`);function Ce(e,t){let r=Dt(e.id),a=hr(e.id);for(let i=0;i<r.length;i++){let s=a[i]??a[0]??t;if(r[i].endsWith(bo)){let l=t.slice(-1);if(/[1-9]/.test(l)&&t===r[i].slice(0,-3)+l)return s.slice(0,-3)+l}else if(r[i]&&r[i]===t)return s}return""}var Ga={"\u2318":"metaKey","\u21E7":"shiftKey","\u2325":"altKey","\u2303":"ctrlKey"},wo={"\u2191":"ArrowUp","\u2193":"ArrowDown","\u2190":"ArrowLeft","\u2192":"ArrowRight","\u21A9":"Enter","\u232B":"Backspace"},Ua=new WeakSet,Ya=e=>Ua.has(e);function yo(e){let t={bubbles:!0,cancelable:!0},r=e;for(;r.length>1&&Ga[r[0]];)t[Ga[r[0]]]=!0,r=r.slice(1);t.key=wo[r]??(/^[A-Z]$/.test(r)&&!t.shiftKey?r.toLowerCase():r),/^[a-z0-9]$/i.test(r)&&(t.code=/\d/.test(r)?`Digit${r}`:`Key${r.toUpperCase()}`);let a=new KeyboardEvent("keydown",t);return Ua.add(a),a}function Ja(e,t,r){let a=ze.filter(s=>!s.own&&!s.fixed&&xo(s.id)&&r(s)),i=a.map(s=>Ce(s,t)).find(Boolean);return!i&&!a.some(s=>hr(s.id).includes(t))?!1:(e.preventDefault(),e.stopImmediatePropagation(),i&&(e.target??document).dispatchEvent(yo(i)),!0)}var vr=new Map;function fe(e,t,r){vr.set(e,{run:t,when:r})}function it(e){let t=vr.get(e);return!!t&&(!t.when||t.when())}function Ie(e,t){return it(e)?(vr.get(e).run(t),!0):!1}var $o={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",Enter:"\u21A9",Backspace:"\u232B",Delete:"\u232B",Escape:"Esc"," ":"Space",Tab:"\u21E5",PageUp:"PgUp",PageDown:"PgDn",Home:"Home",End:"End"},Za={"{":"[","}":"]","~":"`"},Mo=typeof navigator>"u"||/Mac|iPhone|iPad/.test(navigator.platform);function So(e){let t=Mo?e:{key:e.key,code:e.code,shiftKey:e.shiftKey,altKey:e.altKey,metaKey:e.metaKey||e.ctrlKey,ctrlKey:!1},r=$o[t.key],a=r??t.key,i=t.shiftKey;return r||(Za[a]?(a=Za[a],i=!0):/^[a-z]$/i.test(a)?(/^[A-Z]$/.test(a)&&!t.metaKey&&(i=!0),a=i||t.metaKey?a.toUpperCase():a.toLowerCase()):a.length===1&&(i=!1)),t.altKey&&/^(Key[A-Z]|Digit\d)$/.test(t.code)&&(a=t.code.slice(-1)),(t.metaKey?"\u2318":"")+(t.ctrlKey?"\u2303":"")+(t.altKey?"\u2325":"")+(i?"\u21E7":"")+a}var en=()=>({scopes:new Set(["any"]),typing:!1,blocked:!1});function tn(e){en=e}var bt=ze.filter(e=>e.own),Xa=new Set(["\u2191","\u2193","\u2190","\u2192","\u21A9","Space","\u232B","Home","End"]),Lo=e=>ze.some(t=>t.scope==="preview"&&!!Ce(t,e)),Qa=e=>e.replace(/^[⌘⌃⌥⇧]+/,""),Nt=(e,t,r="")=>{let a=e.scope??"any";return a==="preview"&&t.widget&&Xa.has(Qa(r))?!1:a!=="any"?t.scopes.has(a):!t.scopes.has("any")||t.widget&&Xa.has(Qa(r))?!1:!t.scopes.has("preview")||e.over===!0||r&&e.over?.includes(Ce(e,r))?!0:!!t.docked&&!!r&&!Lo(r)},ur="",mr=null,Re=null;function nt(e){if(ur=e,mr&&clearTimeout(mr),!e){Re?.remove(),Re=null;return}mr=setTimeout(()=>nt(""),1600),Re||(Re=document.createElement("div"),Re.className="fe-chord",(document.getElementById("fe")??document.body).appendChild(Re),Tt(Re));let t=bt.filter(r=>it(r.id)&&r.keys.some(a=>a.startsWith(e+" ")));Re.innerHTML=`<kbd>${h(e)}</kbd><span>then</span>${t.slice(0,8).map(r=>`<span class="fe-chord-o"><kbd>${h(r.keys.find(a=>a.startsWith(e+" ")).slice(e.length+1))}</kbd>${h(r.title)}</span>`).join("")}`}function Eo(e){let t=en(),r=So(e),a=document.activeElement;if(Dt("palette").includes(r)&&(/^[⌘⌃⌥]/.test(r)||!t.typing)&&!(a?.id==="fe-ed-src"||a?.isContentEditable))return e.preventDefault(),Ie("palette");if(t.blocked||r==="Esc"&&ga())return nt(""),!1;if(Ja(e,r,c=>t.scopes.has(c.scope??"any")))return nt(""),!0;if(t.typing){nt("");let c=bt.find(u=>u.field&&Ce(u,r)&&Nt(u,t,r)&&it(u.id));return c?(e.preventDefault(),e.stopImmediatePropagation(),Ie(c.id,Ce(c,r)),!0):!1}if(ur){let c=`${ur} ${r}`;nt("");let u=bt.filter(k=>Ce(k,c)&&Nt(k,t,c)&&it(k.id)),x=u.find(k=>(k.scope??"any")!=="any")??u[0];return x&&Ie(x.id,Ce(x,c))?(e.preventDefault(),e.stopImmediatePropagation(),!0):!1}let s=bt.filter(c=>Ce(c,r)&&Nt(c,t,r)&&it(c.id)),l=s.find(c=>(c.scope??"any")!=="any")??s[0];return l?(e.preventDefault(),e.stopImmediatePropagation(),Ie(l.id,Ce(l,r)),!0):bt.some(c=>Nt(c,t,r+" ")&&it(c.id)&&c.keys.some(u=>u.startsWith(r+" ")))?(e.preventDefault(),e.stopImmediatePropagation(),nt(r),!0):!1}function rn(e){document.addEventListener("keydown",t=>{t.defaultPrevented||Ya(t)||e?.(t)||Eo(t)},!0)}var ed=[{id:"all",label:"All",icon:me.apps},{id:"actions",label:"Actions",icon:b.keyboard},{id:"tabs",label:"Tabs",icon:me.tabset},{id:"saved",label:"Saved",icon:me.bm},{id:"recent",label:"Recent",icon:me.recent},{id:"notes",label:"Notes",icon:b.notes},{id:"here",label:"Here",icon:me.folder},{id:"comments",label:"Comments",icon:b.comment},{id:"chats",label:"Chats",icon:b.ai}];var td={feedback:b.bug,keys:b.keyboard,settings:me.gear,hints:b.keyboard,sidebar:b.preview,theme:b.appearance,esc:b.close,up:b.prev,home:me.home,path:b.link,"goto-bg":b.link,"note-rename":b.rename,"note-delete":b.trash,"open-pick":b.folderOpen,save:me.bm,terminal:b.terminal,"terminal-copy":b.copy,"area-next":b.stack,"area-prev":b.stack,"to-listing":b.list,"to-sidebar":b.preview,"to-tabs":b.tab,"to-toolbar":b.stack,"to-path":b.link,"lens-places":me.home,"lens-saved":me.bm,"lens-notes":b.notes,"lens-recent":me.recent,"lens-search":me.search,"lens-ask":b.ai,"lens-docs":b.comment,"open-bg":b.tab,"open-chrome":b.external,menu:b.list,"select-all":b.task,"copy-paths":b.copy,"copy-path":b.copy,"copy-name":b.copy,filter:me.search,"new-note":b.add,"new-note-clip":b.add,"new-note-path":b.add,"tree-open":b.folderOpen,"tree-close":me.folder,deep:b.stack,"view-details":b.table,"view-list":b.list,"view-tree":b.contents,"view-tiles":me.apps,"view-icons":b.image,"sort-name":b.contents,"sort-date":b.clock,"sort-size":b.data,"sort-type":b.file,"sort-rev":b.rotate,group:b.stack,"filter-panel":me.search,hidden:b.eye,"zoom-in":b.zoomIn,"zoom-out":b.zoomOut,"zoom-reset":b.actualSize,"tab-keep":b.tab,"tab-close":b.close,"tab-pin":b.pin,"tab-step":b.next,"tab-reopen":b.reset,"tab-left":b.prev,"tab-right":b.next,"tab-list":b.list,"pv-dock":b.preview,"pv-list":b.list,"pv-copy":b.copy,"pv-ask":b.ai,"pv-tab":b.tab,"pv-open":b.external,"fp-raw":b.fmtCode,"fp-edit":b.rename,"fp-find":me.search,"fp-toc":b.contents,"fp-tab":b.contents,"fp-width":b.fit,"fp-comments":b.comment,"fp-comment":b.comment,"fp-cm-reply":b.comment,"fp-cm-step":b.comment};var jt=e=>e.noneCode||"z";function xt(e){let t={picks:{},agree:{},notes:{},endNotes:""};for(let r of e.decisions??[]){let a=r.options.find(i=>i.rec)??r.options[0];a&&(t.picks[r.id]=a.code),r.note&&(t.notes[r.id]=r.note)}for(let r of e.sections??[])t.agree[r.id]=!0,r.note&&(t.notes[r.id]=r.note);return t}function br(e,t){let r=xt(e);if(!t)return r;for(let a of e.decisions??[]){let i=t.picks?.[a.id];i&&(a.options.some(s=>s.code===i)||a.none&&i===jt(a))&&(r.picks[a.id]=i)}for(let a of e.sections??[])typeof t.agree?.[a.id]=="boolean"&&(r.agree[a.id]=t.agree[a.id]);for(let[a,i]of Object.entries(t.notes??{}))typeof i=="string"&&(r.picks[a]!==void 0||r.agree[a]!==void 0)&&(r.notes[a]=i);return typeof t.endNotes=="string"&&(r.endNotes=t.endNotes),r}function qt(e,t,r){let a=xt(e);if(r in t.picks&&t.picks[r]!==a.picks[r]||r in t.agree&&t.agree[r]!==a.agree[r])return"changed";let s=(t.notes[r]??"").trim();return s&&s!==(a.notes[r]??"").trim()?"noted":null}function Rt(e,t){let r=[...(e.decisions??[]).map(i=>i.id),...(e.sections??[]).map(i=>i.id)],a=r.filter(i=>qt(e,t,i)).length;return{items:r.length,flagged:a,asDrafted:a===0&&!t.endNotes.trim()}}var an=e=>"bfb-dp-answers:"+(e.storageKey||e.title||"untitled");function nn(e,t){let r={d:{},dnotes:{},screens:{},endnotes:t.endNotes};for(let a of e.decisions??[])t.picks[a.id]&&(r.d[a.id]=t.picks[a.id]),r.dnotes[a.id]=t.notes[a.id]??"";for(let a of e.sections??[])r.screens[a.id]={agree:t.agree[a.id]!==!1,note:t.notes[a.id]??""};return r}function on(e,t){let r={picks:{...t.d??{}},agree:{},notes:{},endNotes:t.endnotes??""};for(let a of e.decisions??[])r.notes[a.id]=t.dnotes?.[a.id]??"";for(let a of e.sections??[]){let i=t.screens?.[a.id];r.agree[a.id]=i?.agree!==!1,r.notes[a.id]=i?.note??""}return br(e,r)}function sn(e,t){let r=[],a=e.decisions??[];a.length&&r.push(a.map(s=>s.id+(t.picks[s.id]??"?")).join(" "));let i=[];for(let s of a)(t.notes[s.id]??"").trim()&&i.push(`${s.id}: ${t.notes[s.id].trim()}`);for(let s of e.sections??[]){let l=(t.notes[s.id]??"").trim();(t.agree[s.id]===!1||l)&&i.push(`${s.id}: ${t.agree[s.id]===!1?"DISAGREE":"agree"}${l?` (${l})`:""}`)}return i.length&&r.push("notes (not composed, host down):",...i),t.endNotes.trim()&&r.push("notes:",t.endNotes.trim()),r.join(`
`)}function ln(e,t){let r=xt(e),a=(e.decisions??[]).map(s=>{let l=t.picks[s.id]??"",c=s.options.find(u=>u.code===l)?.label??(s.none&&l===jt(s)?s.noneLabel||"None of these":l);return{id:s.id,code:l,label:c,moved:l!==r.picks[s.id]}}),i=[];for(let s of e.decisions??[])(t.notes[s.id]??"").trim()&&i.push(`${s.id}: ${t.notes[s.id].trim()}`);for(let s of e.sections??[]){let l=(t.notes[s.id]??"").trim();t.agree[s.id]===!1?i.push(`${s.title||s.id}: disagreed${l?`, ${l}`:""}`):l&&i.push(`${s.title||s.id}: ${l}`)}return{picks:a,lines:i}}function dn(e){return`<input type="checkbox" role="switch" class="fe-switch${e.small?" sm":""}${e.cls?" "+e.cls:""}"${e.id?` id="${e.id}"`:""} title="${h(e.title)}" aria-label="${h(e.label??e.title)}"${e.checked?" checked":""}>`}var wt='<span class="fe-grip" title="Drag for more room" aria-hidden="true"></span>';var To=[{id:"zed",label:"Open in Zed"},{id:"vscode",label:"Open in VS Code"},{id:"cursor",label:"Open in Cursor"},{id:"finder",label:"Show in Finder"}],zo=`Show contents (files): cat
Run with bash (files): bash
Add to VS Code: & code --add`,Co=`Show contents: cat
Run with bash: bash
Add to VS Code: & code --add`;function Ho(e){return(typeof e!="string"||e===Co?zo:e).split(`
`).map(t=>t.trim()).filter(Boolean).flatMap(t=>{let r=t.indexOf(":");if(r<1)return[];let a=t.slice(0,r).trim(),i=/\s*\(files\)$/i.test(a),s=a.replace(/\s*\(files\)$/i,""),l=t.slice(r+1).trim(),c=!l.startsWith("&");return c||(l=l.slice(1).trim()),s&&l?[{name:s,cmd:l,terminal:c,...i?{filesOnly:i}:{}}]:[]})}function cn(e){if(!Array.isArray(e.openWith))return Ho(e.openWithCmds);let t=new Set;return e.openWith.filter(r=>!!r&&typeof r.name=="string"&&typeof r.cmd=="string"&&!Ao(r)).filter(r=>{let a=r.name.trim().toLowerCase();return!t.has(a)&&!!t.add(a)}).map(r=>({name:r.name,cmd:r.cmd,terminal:r.terminal!==!1,...r.filesOnly?{filesOnly:!0}:{},...typeof r.color=="string"?{color:r.color}:{}}))}function Ao(e,t=[]){let r=e.name.trim(),a=e.cmd.trim();if(!r)return"Needs a name";if(!a)return"Needs a command";if(/[\n\r]/.test(e.cmd))return"Keep it to one line";if(a.startsWith("&"))return"Use the Window switch instead of &";if(t.some(l=>l.name.trim().toLowerCase()===r.toLowerCase()))return"Another command has this name";let i="",s=!1;for(let l=0;l<a.length;l++){let c=a[l];if(i)c===i[0]?i="":c==="\\"&&(i==='"'||i==="'$")&&l++;else if(c==="\\"){if(l===a.length-1)return"Ends in a backslash";l++}else if(c==="$"&&a[l+1]==="'")i="'$",l++;else if(c==='"'||c==="'")i=c;else if(c==="#"&&(l===0||/\s/.test(a[l-1]))){s=!0;break}}return i?"A quote is left open":s?"A # comment would hide the path":/[;|&]\s*$/.test(a)?"Ends in ; | or &, so the path is lost":""}var Po=e=>`<i class="fe-ow-dot" style="--c:${ya(e)}" aria-hidden="true"></i>`;function Oo(e,t=!1){return To.map(r=>`<div class="row fe-ctx-item" data-act="ow:${r.id}">${b.external}<span>${r.label}</span></div>`).join("")+e.map((r,a)=>t&&r.filesOnly?"":`<div class="row fe-ctx-item" data-act="ow:#${a}" title="${h(r.cmd)} <path>${r.terminal?", in Ghostty":", in the background"}">${r.color?Po(r.color):b.terminal}<span>${h(r.name)}</span></div>`).join("")}function Do(e,t,r,a){let i=e.replace(/^ow:/,""),s=i.startsWith("#")?r[Number(i.slice(1))]:null,l=s?{action:"run_with",path:t,cmd:s.cmd,terminal:s.terminal}:{action:"open_with",path:t,target:i};chrome.runtime.sendMessage({type:"bfb-native-oneshot",host:"com.better_file_browser.ghostty",payload:l},c=>{chrome.runtime.lastError||!c?.ok?a("Could not open it. Is the launcher installed (native/install.sh)?"):c.response?.success===!1&&a(`Could not open it: ${c.response.error}`)})}function pn(e,t){return`<span class="fe-split"><button type="button" class="btn" data-icon ${e} title="Open in the default app">${b.external}</button><button type="button" class="btn fe-split-more" data-icon ${t} title="Other ways to open it" aria-label="Other ways to open it" aria-haspopup="menu">${b.chevronDown}</button></span>`}function fn(e,t,r,a,i){let s=document.createElement("div");s.className="fe-ctx fe-export-menu",s.innerHTML=Oo(a,r);let l=Le(s,{kind:"popover",anchor:e,align:"end",role:"menu",group:"menu",label:"Open with"});s.addEventListener("click",c=>{let u=c.target.closest("[data-act]")?.dataset.act;u&&(l.close("pick"),Do(u,t,a,i))})}var No={fit:!0,zoom:1,rot:0,flip:!1};function wr(e,t,r){return r%180===0?{w:e,h:t}:{w:t,h:e}}function jo(e,t,r,a,i){let s=wr(e,t,r);return!s.w||!s.h?1:Math.min(1,Math.max(a-32,1)/s.w,Math.max(i-32,1)/s.h)}var gn=1.25,hn=e=>Math.min(16,Math.max(.05,e));function qo(e,t=!1){let r=t?e*16:e;return Math.exp(-Math.max(-30,Math.min(30,r))*.01)}function Ro(e){return`translate(-50%,-50%) scaleX(${e.flip?-1:1}) rotate(${e.rot}deg)`}var _e=(e,t,r)=>`<button class="btn" data-icon data-img="${e}" title="${h(r)}" aria-label="${h(r)}">${t}</button>`,xr='<span class="bar-sep" aria-hidden="true"></span>';function mn(e,t){e.innerHTML=`
    <div class="bar fe-ql-imgbar" role="toolbar" aria-label="Image tools">
      ${_e("in",b.zoomIn,"Zoom in")}
      ${_e("out",b.zoomOut,"Zoom out")}
      ${_e("fit",b.fit,"Fit the picture in the panel")}
      ${_e("actual",b.actualSize,"Show at 100%")}
      ${xr}
      ${_e("rotate",b.rotate,"Turn a quarter clockwise")}
      ${_e("flip",b.flip,"Mirror left to right")}
      ${xr}
      ${_e("copy",b.copyImage,"Copy the picture as shown")}
      ${xr}
      ${t.openMore?pn('data-img="open"','data-img="open-more"'):_e("open",b.external,"Open in the default app")}
    </div>
    <div class="fe-ql-imgstage"><div class="fe-ql-imgsizer"><img class="fe-ql-img" src="${h(t.href)}" alt="${h(t.name)}" draggable="false"></div></div>
    <div class="fe-ql-dim"></div>`;let r=e.querySelector(".fe-ql-imgstage"),a=e.querySelector(".fe-ql-imgsizer"),i=e.querySelector("img.fe-ql-img"),s=e.querySelector(".fe-ql-dim"),l={...t.start?.view??No},c=()=>({w:i.naturalWidth,h:i.naturalHeight}),u=()=>l.fit?jo(c().w,c().h,l.rot,r.clientWidth,r.clientHeight):l.zoom,x=()=>{let f=c();if(!f.w)return;let g=u(),v=wr(f.w*g,f.h*g,l.rot);a.style.width=`${v.w}px`,a.style.height=`${v.h}px`,i.style.width=`${f.w*g}px`,i.style.height=`${f.h*g}px`,i.style.transform=Ro(l),s.textContent=`${f.w} \xD7 ${f.h} \xB7 ${Math.round(g*100)}%`,e.dataset.zoom=String(Math.round(g*100)),e.dataset.rot=String(l.rot),e.dataset.flip=l.flip?"1":"0",r.classList.toggle("can-pan",r.scrollWidth>r.clientWidth||r.scrollHeight>r.clientHeight)},k=()=>{x(),t.start&&(r.scrollLeft=t.start.left,r.scrollTop=t.start.top)};i.complete?k():i.addEventListener("load",k,{once:!0}),typeof ResizeObserver<"u"&&new ResizeObserver(()=>{l.fit&&x()}).observe(r);let y=(f,g,v)=>{let T=a.getBoundingClientRect(),M=T.width?(g-T.left)/T.width:.5,S=T.height?(v-T.top)/T.height:.5;l=f,x();let z=a.getBoundingClientRect();r.scrollLeft+=z.left+M*z.width-g,r.scrollTop+=z.top+S*z.height-v},$=()=>{let f=r.getBoundingClientRect();return[f.left+f.width/2,f.top+f.height/2]},q=async()=>{try{let f=await new Promise(Z=>chrome.runtime.sendMessage({type:"bfb-fetch-image",url:new URL(t.href,location.href).href},D=>Z(D??{ok:!1,error:"no reply"})));if(!f.ok||!f.base64)throw new Error(f.error||"could not read the image");let g=Uint8Array.from(atob(f.base64),Z=>Z.charCodeAt(0)),v=URL.createObjectURL(new Blob([g],{type:f.type||"image/png"})),T=new Image;await new Promise((Z,D)=>{T.onload=Z,T.onerror=()=>D(new Error("cannot decode the image")),T.src=v});let M={w:T.naturalWidth,h:T.naturalHeight},S=wr(M.w,M.h,l.rot),z=document.createElement("canvas");z.width=S.w,z.height=S.h;let V=z.getContext("2d");V.translate(S.w/2,S.h/2),V.scale(l.flip?-1:1,1),V.rotate(l.rot*Math.PI/180),V.drawImage(T,-M.w/2,-M.h/2),URL.revokeObjectURL(v);let B=await new Promise(Z=>z.toBlob(Z,"image/png"));if(!B)throw new Error("could not encode the image");await navigator.clipboard.write([new ClipboardItem({"image/png":B})]),gt(e.querySelector('[data-img="copy"]'))}catch(f){t.notify(Ne(f,"Copying the image"))}},F=f=>{if(f==="in"||f==="out"){y({...l,zoom:hn(u()*(f==="in"?gn:1/gn)),fit:!1},...$());return}else if(f==="fit")l={...l,fit:!0};else if(f==="actual"){y({...l,zoom:1,fit:!1},...$());return}else if(f==="rotate")l={...l,rot:(l.rot+90)%360};else if(f==="flip")l={...l,flip:!l.flip};else if(f==="copy"){q();return}else if(f==="open"){t.openNative(t.path).then(g=>{g||t.notify("Open in app needs the native host: run native/install.sh")});return}x()};return e.querySelector(".fe-ql-imgbar").addEventListener("click",f=>{let g=f.target.closest("[data-img]");g?.dataset.img==="open-more"?t.openMore?.(g):g&&F(g.dataset.img)}),r.addEventListener("wheel",f=>{(f.ctrlKey||f.metaKey)&&(f.preventDefault(),y({...l,zoom:hn(u()*qo(f.deltaY,f.deltaMode===1)),fit:!1},f.clientX,f.clientY))},{passive:!1}),r.addEventListener("pointerdown",f=>{if(f.button!==0||!r.classList.contains("can-pan"))return;let g=f.clientX,v=f.clientY;r.setPointerCapture(f.pointerId),r.classList.add("panning");let T=S=>{r.scrollLeft-=S.clientX-g,r.scrollTop-=S.clientY-v,g=S.clientX,v=S.clientY},M=()=>{r.classList.remove("panning"),r.removeEventListener("pointermove",T),r.removeEventListener("pointerup",M),r.removeEventListener("pointercancel",M)};r.addEventListener("pointermove",T),r.addEventListener("pointerup",M),r.addEventListener("pointercancel",M)}),r.addEventListener("dblclick",f=>{if(!l.fit){l={...l,fit:!0},x();return}y({...l,fit:!1,zoom:u()<1?1:2},f.clientX,f.clientY)}),{state:()=>({view:{...l},left:r.scrollLeft,top:r.scrollTop})}}(()=>{let e=f=>String(f).replace(/[&<>"]/g,g=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[g]),t=f=>e(f).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>"),r=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,a={find:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5 14 14"/></svg>',out:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3.5 8h9"/></svg>',in:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3.5 8h9M8 3.5v9"/></svg>',width:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 3v10M14 3v10M4.5 8h7M6 6l-2 2 2 2M10 6l2 2-2 2"/></svg>',all:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10"/></svg>',copy:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="5" y="5" width="8.5" height="8.5" rx="1.5"/><path d="M3 10.5V3.8C3 3.4 3.4 3 3.8 3h6.7"/></svg>',save:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M8 2.5v8M4.5 7 8 10.5 11.5 7M3 13.5h10"/></svg>',expand:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9.5 2.5h4v4M13.5 2.5 9 7M6.5 13.5h-4v-4M2.5 13.5 7 9"/></svg>',reset:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 8a5 5 0 1 0 1.5-3.6M3 2.5v2.5h2.5"/></svg>'},i=f=>`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${f}</svg>`;Object.assign(a,{tidy:i('<rect x="1.5" y="2" width="5.5" height="3.5" rx="1"/><rect x="9" y="10.5" width="5.5" height="3.5" rx="1"/><path d="M4.25 5.5v2.75h7.5v2.25"/>'),packed:i('<rect x="5.25" y="2" width="5.5" height="3.5" rx="1"/><rect x="1.5" y="10.5" width="5" height="3.5" rx="1"/><rect x="9.5" y="10.5" width="5" height="3.5" rx="1"/><path d="M6.8 5.5 4.2 10.5M9.2 5.5l2.6 5"/>'),down:i('<path d="M8 2.5v11M4 9.5l4 4 4-4"/>'),right:i('<path d="M2.5 8h11M9.5 4l4 4-4 4"/>'),curved:i('<path d="M2.5 13.5C2.5 6.5 13.5 9.5 13.5 2.5"/>'),square:i('<path d="M2.5 13.5V10a2 2 0 0 1 2-2h7a2 2 0 0 0 2-2V2.5"/>'),navigate:i('<path d="M3.5 2.5 12.5 7l-4 1.2-1.7 4.3z"/>'),focus:i('<circle cx="8" cy="8" r="5.5"/><circle cx="8" cy="8" r="2"/>'),walk:i('<path d="M3.5 3.5v9l6.5-4.5z"/><path d="M12.5 3.5v9"/>'),look:i('<path d="M8 2.5a5.5 5.5 0 1 0 0 11c.9 0 1.3-.6 1.3-1.2 0-.8-.6-1-.6-1.8 0-.6.5-1 1.1-1h1.4a2.3 2.3 0 0 0 2.3-2.3c0-2.6-2.5-4.7-5.5-4.7z"/><circle cx="5.3" cy="7.2" r=".7"/><circle cx="7.6" cy="5.1" r=".7"/><circle cx="10.4" cy="5.7" r=".7"/>'),panel:i('<rect x="2" y="2.5" width="12" height="11" rx="1.5"/><path d="M10 2.5v11"/>'),code:i('<path d="M6 4.5 2.5 8 6 11.5M10 4.5l3.5 3.5-3.5 3.5"/>'),caret:'<svg class="dl-caret" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 6.5 8 9.5l3-3"/></svg>',close:i('<path d="M4 4l8 8M12 4l-8 8"/>'),diagram:i('<rect x="1.5" y="2" width="5.5" height="4" rx="1"/><rect x="9" y="10" width="5.5" height="4" rx="1"/><path d="M4.25 6v2.5a1.5 1.5 0 0 0 1.5 1.5H9"/>'),fsvg:i('<circle cx="3.5" cy="12.5" r="1.5"/><circle cx="12.5" cy="3.5" r="1.5"/><path d="M5 12.5c4 0 2-9 6-9"/>'),fpng:i('<rect x="2" y="3" width="12" height="10" rx="1.5"/><circle cx="6" cy="6.5" r="1.2"/><path d="m2.5 12 4-3.5 2.5 2 2-1.5 3 2.5"/>'),fpdf:i('<path d="M4 2h5.5L12.5 5v9H4z"/><path d="M9.5 2v3h3M6 9h4.5M6 11.5h3"/>'),fmd:i('<rect x="1.5" y="3.5" width="13" height="9" rx="1.5"/><path d="M4 10.5v-5l2 2.5 2-2.5v5M11.5 5.5v5M10 9l1.5 1.5L13 9"/>'),ftxt:i('<path d="M3 4h10M3 7h10M3 10h7M3 13h5"/>')});let s=f=>String(f??"").replace(/<br\s*\/?>/gi," \xB7 ").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim(),l=f=>String(f??"").split(/<br\s*\/?>/i).map(s).filter(Boolean),c=f=>f.replace(/^[^\p{L}\p{N}]+/u,""),u=0,x=null;function k(f){let g=(f??"").split(`
`),v=[],T=[],M="",S=null,z=[],V=I=>I.toLowerCase().replace(/[^\w\- ]+/g,"").trim().replace(/ /g,"-");for(let I=0;I<g.length;I++){let W=g[I];if(S!==null){W.startsWith("```")?(T.push({section:M,lang:S,lines:z}),S=null,z=[]):z.push(W);continue}if(W.startsWith("```")){S=W.slice(3).trim();continue}let te=W.match(/^#{1,4}\s+(.*)/);if(te){M=te[1].trim();continue}if(W.startsWith("|")&&g[I+1]&&/^\|[\s:|-]+\|$/.test(g[I+1].trim())){let G=j=>j.trim().replace(/^\||\|$/g,"").split("|").map(ae=>ae.trim()),re={section:M,anchor:V(M),headers:G(W),rows:[]};for(I+=2;I<g.length&&g[I].startsWith("|");I++)re.rows.push(G(g[I]));I--,v.push(re)}}let B=T.find(I=>!I.lang&&I.lines.some(W=>W.includes("\u25BC")))?.lines??[],Z=v.find(I=>/legend/i.test(I.section)),D=new Map((Z?.rows??[]).map(I=>[I[1]?.toLowerCase(),{mark:I[0],name:I[1],meaning:I[2]}])),Y=I=>new RegExp(`(^|[^\\w])${I}([^\\w]|$)`);return{legend:D,rowsFor(I){if(!I)return[];let W=Y(I);return v.filter(te=>te!==Z).flatMap(te=>te.rows.filter(G=>G.some(re=>W.test(re))).map(G=>({t:te,r:G})))},pathFor(I){if(!I)return[];let W=Y(I),te=B.findIndex(re=>W.test(re));if(te<0)return[];let G=[];for(let re=te+1;re<B.length&&/^\s+[│├]/.test(B[re]);re++){let j=B[re].replace(/[│├└─]+/g," ").replace(/\s*▶\s*/g," \u2192 ").replace(/\s+/g," ").trim();j&&G.push(j)}return G}}}function y(f){if(f.length<3)return"M"+f.map(z=>`${z.x},${z.y}`).join("L");let g=`M${f[0].x},${f[0].y}`,v=f[0].x,T=f[0].y,M=f[1].x,S=f[1].y;g+=`L${(5*v+M)/6},${(5*T+S)/6}`;for(let z=2;z<f.length;z++){let{x:V,y:B}=f[z];g+=`C${(2*v+M)/3},${(2*T+S)/3} ${(v+2*M)/3},${(T+2*S)/3} ${(v+4*M+V)/6},${(T+4*S+B)/6}`,v=M,T=S,M=V,S=B}return g+=`C${(2*v+M)/3},${(2*T+S)/3} ${(v+2*M)/3},${(T+2*S)/3} ${M},${S}`,g}function $(f,g=12){let v=`M${f[0].x},${f[0].y}`;for(let M=1;M<f.length-1;M++){let S=f[M-1],z=f[M],V=f[M+1],B=Math.hypot(z.x-S.x,z.y-S.y),Z=Math.hypot(V.x-z.x,V.y-z.y),D=Math.min(g,B/2,Z/2);if(!D){v+=`L${z.x},${z.y}`;continue}v+=`L${z.x+(S.x-z.x)/B*D},${z.y+(S.y-z.y)/B*D}Q${z.x},${z.y} ${z.x+(V.x-z.x)/Z*D},${z.y+(V.y-z.y)/Z*D}`}let T=f[f.length-1];return v+`L${T.x},${T.y}`}let q=f=>{let g=5381;for(let v=0;v<f.length;v++)g=(g<<5)+g+f.charCodeAt(v)|0;return(g>>>0).toString(36)+f.length.toString(36)};function F(f,g){let v=++u,T="dl-"+(g.key??"lab")+"-",M=!!g.compact,S=g.store??{get(n,o){try{let d=localStorage.getItem(T+n);return d==null?o:JSON.parse(d)}catch{return o}},set(n,o){try{localStorage.setItem(T+n,JSON.stringify(o))}catch{}}},z=typeof g.mermaid=="function"?null:g.mermaid??window.mermaid,V=async()=>(z||(z=await g.mermaid()),z.__dlInit||(z.initialize({startOnLoad:!1,securityLevel:"strict"}),z.__dlInit=!0),z.__dlPrimed||(await z.mermaidAPI.getDiagramFromText(g.src).catch(()=>{}),z.__dlPrimed=!0),z),B=q(g.src),Z=(g.src.match(/^\s*(?:flowchart|graph)\s+(TB|TD|BT|RL|LR)\b/m)?.[1]??"TD").replace("TB","TD"),D={layout:S.get("layout","elk"),dir:S.get("dir",Z),look:S.get("look","classic"),style:S.get("style","soft"),edges:S.get("edges","curved"),mode:M?"navigate":S.get("mode","navigate")},Y=k(g.md),I=(n,o,d)=>`<div class="dl-seg" data-opt="${n}" role="group" aria-label="${o}">${d.map(([p,m,L])=>`<button type="button" data-v="${p}" title="${e(o+": "+L)}" aria-label="${e(L)}">${m}</button>`).join("")}</div>`,W=(n,o,d,p="",m="")=>`<button type="button" class="dl-act${p?"":" dl-icon"}" data-act="${n}" title="${e(d)}" aria-label="${e(d)}"${m}>${o}${p}</button>`,te=(n,o,d,p)=>`<div class="dl-menu" data-menu="${n}"><button type="button" class="dl-act dl-menu-btn" aria-haspopup="menu" aria-expanded="false" title="${e(d)}" aria-label="${e(d)}">${o}${a.caret}</button><div class="dl-menu-list" role="menu" hidden>${p}</div></div>`,G=(n,o,d,p)=>`<button type="button" role="menuitem" ${n} title="${e(p)}">${o}<span><b>${e(d)}</b><small>${e(p)}</small></span></button>`,re=(n,o,d)=>`<div class="dl-menu-sec" data-opt="${n}" role="group" aria-label="${o}"><h4>${o}</h4>${d.map(([p,m,L])=>`<button type="button" role="menuitemradio" data-v="${p}" title="${e(L)}"><span><b>${e(m)}</b><small>${e(L)}</small></span></button>`).join("")}</div>`,j=[["svg",a.fsvg,"SVG","The picture, sharp at any size"],["png",a.fpng,"PNG","The picture as an image, twice the size"],["pdf",a.fpdf,"PDF","One page holding the picture"],["md",a.fmd,"Markdown","The mermaid in a fenced block, to paste in a doc"],["txt",a.ftxt,"Text","The mermaid source alone"]],ae=g.themeHost??document.documentElement,w=()=>{f.dataset.tone=ae.dataset.theme==="light"?"light":"dark"};w(),f.classList.add("dl"),f.classList.toggle("dl-compact",M),(g.panel===!1||M)&&f.classList.add("dl-nopanel"),g.height&&f.style.setProperty("--dl-height",g.height);let E=(n,o,d,p)=>`<button type="button" role="tab" data-mode="${n}" title="${e(d+": "+p)}">${o}<b>${d}</b></button>`;f.innerHTML=`
      <div class="dl-top">
        ${g.title?`<div class="dl-title"><span class="dl-title-icon">${g.icon??a.diagram}</span><div><b>${e(g.title)}</b><small class="dl-subtitle">${e(g.subtitle??"")}</small></div></div>`:""}
        ${M?"":`<div class="dl-modes" role="tablist" aria-label="How to read the diagram">
          ${E("navigate",a.navigate,"Navigate","hover and click steps")}
          ${E("focus",a.focus,"Focus","one step's part of the flow")}
          ${E("walkthrough",a.walk,"Walk","step through the flow")}
        </div>`}
        <div class="dl-opts">
          ${I("layout","Layout",[["elk",a.tidy,"Tidy, fewer crossing lines and steps in clear lanes"],["dagre",a.packed,"Compact, mermaid's usual layout: tighter, more lines cross"]])}
          ${I("dir","Flow",[["TD",a.down,"Top to bottom"],["LR",a.right,"Left to right"]])}
          ${I("edges","Lines",[["curved",a.curved,"Curved"],["rounded",a.square,"Square, right angles with rounded corners"]])}
          ${M?"":te("look",a.look,"Colour and shapes",re("style","Colour",[["soft","Soft","A pale wash of each kind"],["outline","Outline","Plain cards, coloured lines"],["bold","Bold","Solid colours, like sticky notes"]])+re("look","Shapes",[["classic","Classic","Mermaid's classic shapes"],["neo","Neo","Mermaid's newer, rounder shapes"]]))}
        </div>
        <div class="dl-acts">
          ${W("reset",a.reset,"Put moved boxes back",""," disabled")}
          ${(g.tools??[]).map(n=>W(n.act,n.icon,n.title,n.label??"",n.pressed!=null?` aria-pressed="${n.pressed}"`:"")).join("")}
          ${M||g.panel===!1?"":W("panel",a.panel,"Show or hide the side panel","",' aria-pressed="true"')}
          ${W("raw",a.code,"Show the mermaid text","",' aria-pressed="false"')}
          ${W("copy",a.copy,"Copy the mermaid source")}
          ${te("export",a.save,"Download",j.map(([n,o,d,p])=>G(`data-export="${n}"`,o,d,p)).join(""))}
          ${g.expand?W("expand",a.expand,"Open large, with the side panel"):""}
          ${g.onClose?W("close",a.close,"Close (Esc)"):""}
        </div>
      </div>
      <div class="dl-main">
        <div class="dl-stage" aria-label="Diagram">
          <div class="dl-world"></div>
          <div class="dl-float dl-find">${a.find}<input type="search" placeholder="Find a step" aria-label="Find a step" autocomplete="off"><kbd>/</kbd><ul role="listbox"></ul></div>
          <div class="dl-float dl-zoom" role="group" aria-label="Zoom">
            <button type="button" data-z="out" title="Zoom out (-)" aria-label="Zoom out">${a.out}</button>
            <button type="button" data-z="one" class="dl-pct" title="Back to 100%">100%</button>
            <button type="button" data-z="in" title="Zoom in (+)" aria-label="Zoom in">${a.in}</button><i></i>
            <button type="button" data-z="width" title="Fit the width, text stays readable (w)" aria-label="Fit width">${a.width}</button>
            <button type="button" data-z="all" title="See it all (f)" aria-label="See it all">${a.all}</button>
          </div>
          <div class="dl-float dl-legend" aria-label="Kinds of step"></div>
          <div class="dl-float dl-mini" title="Minimap: click or drag to move"><div class="dl-mini-svg"></div><div class="dl-mini-view"></div></div>
          <div class="dl-hint" aria-live="polite"></div>
          <div class="dl-toast" aria-live="polite"></div>
        </div>
        <div class="dl-resize" role="separator" aria-orientation="vertical" title="Drag to resize the side panel"></div>
        <aside class="dl-panel" aria-live="polite"></aside>
      </div>
      <pre class="dl-raw" hidden></pre>`;let H=n=>f.querySelector(n),J=H(".dl-stage"),ce=H(".dl-world"),xe=H(".dl-panel"),Fe=H(".dl-hint");f.addEventListener("pointerenter",()=>{x=v}),f.addEventListener("focusin",()=>{x=v}),(!x||!M)&&(x=v);let Ar,Ge=(n,o=!1)=>{let d=H(".dl-toast");d.textContent=n,d.classList.toggle("dl-busy",o),clearTimeout(Ar),o||(Ar=setTimeout(()=>{d.textContent="",d.classList.remove("dl-busy")},2200))},R={nodes:new Map,edges:[],out:new Map,in:new Map,classes:{}},He=n=>c(l(R.nodes.get(n)?.text)[0]??n),Wn=n=>l(R.nodes.get(n)?.text).slice(1).join(" \xB7 "),$t=n=>n.classes.find(o=>R.classes[o]);function Ft(n,o=0){let d=s(R.nodes.get(n)?.text).match(/\b([A-Z]\d{1,2})\b/);if(d)return{key:d[1],via:null};if(o>1)return{key:null,via:null};for(let p of R.in.get(n)??[]){let m=Ft(p.start,o+1);if(m.key)return{key:m.key,via:p.start}}return{key:null,via:null}}let Bt=n=>{let o=Ft(n);return o.key&&!o.via?o.key:n};async function Kn(){let n=await g.cache?.get("m:"+B).catch(()=>null);if(!n){let o=await(await V()).mermaidAPI.getDiagramFromText(g.src);if(n={flow:typeof o.db.getVertices=="function",nodes:[],edges:[],classes:{}},n.flow){let d=o.db.getVertices();for(let m of d instanceof Map?d.values():Object.values(d))n.nodes.push({id:m.id,text:m.text,type:m.type,classes:m.classes??[]});n.edges=o.db.getEdges().map(m=>({id:m.id,start:m.start,end:m.end,text:s(m.text)}));let p=o.db.getClasses();for(let[m,L]of p instanceof Map?p:Object.entries(p)){let N=(L.styles??[]).map(_=>_.match(/^stroke:\s*(#[0-9a-f]{3,8})/i)?.[1]).find(Boolean);N&&(n.classes[m]={name:m,hue:N})}}g.cache?.set("m:"+B,n)}R.flow=n.flow;for(let o of n.nodes)R.nodes.set(o.id,o);R.edges=n.edges,R.classes=n.classes;for(let o of R.edges)(R.out.get(o.start)??R.out.set(o.start,[]).get(o.start)).push(o),(R.in.get(o.end)??R.in.set(o.end,[]).get(o.end)).push(o);f.classList.toggle("dl-plain",!R.flow)}function Wt(n,o){let d=new Map([[n,0]]),p=[n],m=new Set;for(;p.length;){let L=p.shift();for(let N of(o==="out"?R.out:R.in).get(L)??[]){let _=o==="out"?N.end:N.start;m.add(N.id),d.has(_)||(d.set(_,d.get(L)+1),p.push(_))}}return{nodes:d,edges:m}}let O={svg:null,nodes:new Map,edges:new Map,base:new Map,boxes0:new Map,boxes:new Map,W:0,H:0},Vn=0,Be={},Kt=()=>`pos-${D.layout}-${D.dir}-${D.look}`;async function Vt(){let n=getComputedStyle(f).fontFamily,o=R.flow?{layout:D.layout,look:D.look,theme:"base",themeVariables:{fontFamily:n,fontSize:"13.5px"},flowchart:{padding:16,wrappingWidth:240,nodeSpacing:40,rankSpacing:56}}:{theme:f.dataset.tone==="light"?"default":"dark",themeVariables:{fontFamily:n}},p=`---
config:
`+Object.entries(o).map(([A,K])=>`  ${A}: ${JSON.stringify(K)}`).join(`
`)+`
---
`+(R.flow?g.src.replace(/^(\s*)(flowchart|graph)\s+\w+/m,`$1$2 ${D.dir}`):g.src),m=`s:${q(p)}`,L=A=>typeof A=="string"&&/viewBox="[-\d.]+ [-\d.]+ [1-9]/.test(A),N=await g.cache?.get(m).catch(()=>null);if(!L(N)){try{let A=await V();for(let K=0;K<2&&!L(N);K++)({svg:N}=await A.render(`dl${v}r${++Vn}`,p))}catch(A){return ce.innerHTML="",rr(A),!1}if(!L(N))return ce.innerHTML="",rr(new Error("mermaid drew nothing")),!1;g.cache?.set(m,N)}J.querySelector(".dl-msg")?.remove(),ce.innerHTML=N;let _=ce.querySelector("svg"),U=_.viewBox.baseVal;if(_.removeAttribute("style"),_.setAttribute("width",U.width),_.setAttribute("height",U.height),Object.assign(O,{svg:_,W:U.width,H:U.height}),O.nodes.clear(),O.edges.clear(),O.base.clear(),!R.flow)return O.boxes0.clear(),O.boxes.clear(),Lt(),!0;let oe="http://www.w3.org/2000/svg";for(let A of _.querySelectorAll("g.node")){let K=A.id.match(/-flowchart-(.+)-\d+$/);if(!K||!R.nodes.has(K[1]))continue;let le=K[1],ie=R.nodes.get(le),ke=$t(ie);A.dataset.node=le,ke&&(A.dataset.k=ke,A.style.setProperty("--k",R.classes[ke].hue));for(let ve of A.querySelectorAll("[style]"))for(let Qe of["fill","stroke","color"])ve.style.removeProperty(Qe);for(let ve of Object.keys(R.classes))A.classList.remove(ve);if(ie.type==="stadium"&&D.look==="classic"){let ve=A.querySelector(":scope > .label-container, :scope > path, :scope > g.basic");if(ve){let Qe=ve.getBBox(),ea=document.createElementNS(oe,"rect");Object.entries({x:Qe.x,y:Qe.y,width:Qe.width,height:Qe.height,class:"dl-term"}).forEach(([oi,si])=>ea.setAttribute(oi,si)),ve.replaceWith(ea)}}let ue=A.querySelector(".nodeLabel p")??A.querySelector(".nodeLabel");if(ue){let ve=ue.innerHTML.split(/<br\s*\/?>/i);ue.innerHTML=`<span class="dl-t">${ve[0]}</span>`+(ve.length>1?`<span class="dl-s">${ve.slice(1).join("<br>")}</span>`:"")}let dt=(A.getAttribute("transform")??"").match(/translate\(\s*([-\d.e]+)[ ,]+([-\d.e]+)/);O.base.set(le,dt?{x:+dt[1],y:+dt[2]}:{x:0,y:0}),O.nodes.set(le,A)}for(let A of _.querySelectorAll('path[data-edge="true"]')){let K=null;try{K=JSON.parse(atob(A.dataset.points))}catch{}A.removeAttribute("marker-end"),A.removeAttribute("marker-start");let le=document.createElementNS(oe,"path");le.setAttribute("class","dl-head"),le.setAttribute("d","M0,0 L-8,-4 L-8,4 Z"),A.after(le);let ie=document.createElementNS(oe,"path");ie.setAttribute("class","dl-ehit"),ie.dataset.e=A.dataset.e=le.dataset.e=A.dataset.id,A.before(ie),O.edges.set(A.dataset.id,{path:A,head:le,hit:ie,pts:K,label:null,lpos:null})}for(let A of _.querySelectorAll(".edgeLabel .label[data-id]")){let K=O.edges.get(A.dataset.id);if(!K)continue;K.label=A.closest("g.edgeLabel"),K.label.dataset.e=A.dataset.id;let le=(K.label.getAttribute("transform")??"").match(/translate\(\s*([-\d.e]+)[ ,]+([-\d.e]+)/);K.lpos=le?{x:+le[1],y:+le[2]}:null}let se=document.createElementNS(oe,"g");se.setAttribute("class","dl-guides"),_.append(se),ce.classList.remove("dl-anim"),ce.style.transform="none";let pe=ce.getBoundingClientRect();O.boxes0.clear();for(let[A,K]of O.nodes){let le=K.getBoundingClientRect();O.boxes0.set(A,{x:le.left-pe.left,y:le.top-pe.top,w:le.width,h:le.height})}return Be=S.get(Kt(),{}),Ut(),_r(),!0}let Mt=n=>Be[n]??{dx:0,dy:0};function Pr(n){let o=O.base.get(n),d=Mt(n),p=O.boxes0.get(n);O.nodes.get(n).setAttribute("transform",`translate(${o.x+d.dx}, ${o.y+d.dy})`),O.boxes.set(n,{...p,x:p.x+d.dx,y:p.y+d.dy})}function Gt(n){let o=O.edges.get(n);if(!o?.pts)return;let d=R.edges.find(A=>A.id===n),p=Mt(d.start),m=Mt(d.end),L=o.pts,N=p.dx||p.dy||m.dx||m.dy;if(N){let A={x:L[0].x+p.dx,y:L[0].y+p.dy},K={x:L.at(-1).x+m.dx,y:L.at(-1).y+m.dy};if(D.dir==="TD"?K.y-A.y>24:K.x-A.x>24)if(D.dir==="TD"){let ie=(A.y+K.y)/2;L=[A,{x:A.x,y:ie},{x:K.x,y:ie},K]}else{let ie=(A.x+K.x)/2;L=[A,{x:ie,y:A.y},{x:ie,y:K.y},K]}else{let ie=0,ke=[0];for(let ue=1;ue<L.length;ue++)ie+=Math.hypot(L[ue].x-L[ue-1].x,L[ue].y-L[ue-1].y),ke.push(ie);L=L.map((ue,dt)=>{let ve=ie?ke[dt]/ie:0;return{x:ue.x+p.dx*(1-ve)+m.dx*ve,y:ue.y+p.dy*(1-ve)+m.dy*ve}})}}let _=L.at(-1),U=L.findLast?.((A,K)=>K<L.length-1&&(A.x!==_.x||A.y!==_.y))??L.at(-2),oe=Math.atan2(_.y-U.y,_.x-U.x),se=[...L.slice(0,-1),{x:_.x-Math.cos(oe)*6,y:_.y-Math.sin(oe)*6}],pe=D.edges==="curved"?y(se):$(se);if(o.path.setAttribute("d",pe),o.hit?.setAttribute("d",pe),o.head.setAttribute("transform",`translate(${_.x}, ${_.y}) rotate(${oe*180/Math.PI})`),o.label&&o.lpos)if(N){let A=o.path.getTotalLength(),K=o.path.getPointAtLength(A/2);o.label.setAttribute("transform",`translate(${K.x}, ${K.y})`)}else o.label.setAttribute("transform",`translate(${o.lpos.x}, ${o.lpos.y})`)}function Ut(){for(let n of O.nodes.keys())Pr(n);for(let n of O.edges.keys())Gt(n);H('[data-act="reset"]').disabled=!Object.keys(Be).length,Lt()}let P={x:0,y:0,k:1},Ue=.85,Me=()=>({w:J.clientWidth,h:J.clientHeight});function ye(n=!1){ce.classList.toggle("dl-anim",n&&!r()),ce.style.transform=`translate(${P.x}px, ${P.y}px) scale(${P.k})`,H(".dl-pct").textContent=Math.round(P.k*100)+"%",Et()}function Yt(n=!0){let{w:o}=Me();P.k=Math.max(Ue,Math.min(1.15,(o-64)/O.W)),P.x=O.W*P.k<o?(o-O.W*P.k)/2:32,P.y=64,ye(n)}function Or(n=!0){let{w:o,h:d}=Me();P.k=Math.min(1.4,(o-64)/O.W,(d-120)/O.H),P.x=(o-O.W*P.k)/2,P.y=56+(d-120-O.H*P.k)/2,ye(n)}function Gn(n,o=1.2){let{w:d,h:p}=Me();P.k=Math.max(Ue,Math.min(o,(d-160)/n.w,(p-160)/n.h)),P.x=d/2-(n.x+n.w/2)*P.k,P.y=p/2-(n.y+n.h/2)*P.k,ye(!0)}let Un=n=>{let o=[...n].map(m=>O.boxes.get(m)).filter(Boolean);if(!o.length)return null;let d=Math.min(...o.map(m=>m.x)),p=Math.min(...o.map(m=>m.y));return{x:d,y:p,w:Math.max(...o.map(m=>m.x+m.w))-d,h:Math.max(...o.map(m=>m.y+m.h))-p}};function st(n,o=Math.max(P.k,1)){let d=O.boxes.get(n);if(!d)return;let{w:p,h:m}=Me();P.k=o,P.x=p/2-(d.x+d.w/2)*o,P.y=m/2-(d.y+d.h/2)*o,ye(!0)}function Ye(n,o,d){let p=Math.min(3,Math.max(.15,P.k*d));P.x=n-(n-P.x)*(p/P.k),P.y=o-(o-P.y)*(p/P.k),P.k=p,ye(!1)}J.addEventListener("wheel",n=>{if(M&&!(n.ctrlKey||n.metaKey))return;n.preventDefault();let o=J.getBoundingClientRect();n.ctrlKey||n.metaKey?Ye(n.clientX-o.left,n.clientY-o.top,Math.exp(-n.deltaY*.01)):(P.x-=n.deltaX,P.y-=n.deltaY,ye(!1))},{passive:!1});let he=null;J.addEventListener("pointerdown",n=>{if(n.button!==0||n.target.closest(".dl-float"))return;let o=n.target.closest("g.node")?.dataset.node;he={x:n.clientX,y:n.clientY,cx:P.x,cy:P.y,moved:!1,node:o,d0:o?{...Mt(o)}:null}});let Dr=7;function Nr(n){let o=O.svg?.querySelector(".dl-guides");o&&(o.innerHTML=n.map(([d,p,m,L])=>`<line x1="${d}" y1="${p}" x2="${m}" y2="${L}"/>`).join(""))}window.addEventListener("pointermove",n=>{if(!f.isConnected||!he)return;let o=n.clientX-he.x,d=n.clientY-he.y;if(!he.moved&&Math.hypot(o,d)<4)return;if(he.moved||(he.moved=!0,J.classList.add(he.node?"dl-dragging":"dl-panning")),!he.node){P.x=he.cx+o,P.y=he.cy+d,ye(!1);return}let p=he.node,m=O.boxes0.get(p),L=he.d0.dx+o/P.k,N=he.d0.dy+d/P.k,_=m.x+m.w/2+L,U=m.y+m.h/2+N,oe=[],se=Dr/P.k,pe=Dr/P.k,A=null,K=null;for(let[le,ie]of O.boxes){if(le===p)continue;let ke=ie.x+ie.w/2,ue=ie.y+ie.h/2;Math.abs(ke-_)<se&&(se=Math.abs(ke-_),A={v:ke,b:ie}),Math.abs(ue-U)<pe&&(pe=Math.abs(ue-U),K={v:ue,b:ie})}A&&(L+=A.v-_,oe.push([A.v,Math.min(A.b.y,m.y+N),A.v,Math.max(A.b.y+A.b.h,m.y+N+m.h)])),K&&(N+=K.v-U,oe.push([Math.min(K.b.x,m.x+L),K.v,Math.max(K.b.x+K.b.w,m.x+L+m.w),K.v])),Be[p]={dx:Math.round(L),dy:Math.round(N)},Pr(p);for(let le of[...R.out.get(p)??[],...R.in.get(p)??[]])Gt(le.id);Nr(oe)}),window.addEventListener("pointerup",n=>{if(!f.isConnected||!he)return;let o=he;if(he=null,J.classList.remove("dl-panning","dl-dragging"),o.moved&&o.node){Nr([]),S.set(Kt(),Be),Ut(),ne[D.mode].refresh();return}o.moved||(o.node?ne[D.mode].click(o.node,n):ne[D.mode].background())}),J.addEventListener("dblclick",n=>{n.target.closest("g.node, .dl-float")||lt(!0)}),J.addEventListener("pointerover",n=>{if(he)return;let o=n.target.closest?.("g.node")?.dataset.node;if(o)return ne[D.mode].hover?.(o);let d=n.target.closest?.("[data-e]")?.dataset.e;d&&jr(d)}),J.addEventListener("pointerout",n=>{if(he)return;let o=n.target.closest?.("g.node");if(o&&!o.contains(n.relatedTarget))return ne[D.mode].hover?.(null);let d=n.target.closest?.("[data-e]");d&&!n.relatedTarget?.closest?.(`[data-e="${d.dataset.e}"]`)&&jr(null)});let St="";function jr(n){O.svg?.querySelectorAll(".dl-ehov").forEach(p=>p.classList.remove("dl-ehov")),O.svg?.classList.toggle("dl-ehovering",!!n),Fe.textContent===St&&(Fe.textContent=""),St="";let o=n&&R.edges.find(p=>p.id===n);if(!o)return;let d=O.edges.get(n);for(let p of[d?.path,d?.head,d?.label,O.nodes.get(o.start),O.nodes.get(o.end)])p?.classList.add("dl-ehov");St=`${He(o.start)} \u2192 ${He(o.end)}${o.text?`: ${o.text}`:""}`,Fe.textContent=St}let ge={el:H(".dl-mini"),s:1,dots:[]};function Je({nodes:n=[],edges:o=[],how:d="dim",sel:p=[],cur:m=null,trail:L=[]}={}){let N=O.svg;if(!N)return;let _=new Set(n),U=new Set([...o,...L]),oe=new Set(L);N.classList.toggle("dl-dim",d==="dim"&&_.size>0),N.classList.toggle("dl-hide",d==="hide"&&_.size>0);for(let[se,pe]of O.nodes)pe.classList.toggle("dl-on",_.has(se)),pe.classList.toggle("dl-sel",p.includes(se)),pe.classList.toggle("dl-cur",se===m);for(let[se,pe]of O.edges)for(let A of[pe.path,pe.head,pe.label].filter(Boolean))A.classList.toggle("dl-on",U.has(se)),A.classList.toggle("dl-trail",oe.has(se));ge.dots=[...m?[m]:[],...p],Et()}let qr=n=>{let o=[...R.out.get(n)??[],...R.in.get(n)??[]];return{nodes:[n,...o.map(d=>d.start),...o.map(d=>d.end)],edges:o.map(d=>d.id)}};function Lt(){if(!O.svg)return;ge.s=Math.min(180/O.W,200/O.H);let n=Math.round(O.W*ge.s),o=Math.round(O.H*ge.s);Object.assign(ge.el.style,{width:n+"px",height:o+"px"});let d=O.svg.cloneNode(!0);d.setAttribute("width",n),d.setAttribute("height",o),d.querySelectorAll("[id]:not(svg)").forEach(p=>p.removeAttribute("id")),ge.el.querySelector(".dl-mini-svg").replaceChildren(d),Et()}function Et(){if(!O.svg)return;let{w:n,h:o}=Me(),d=ge.s,p=ge.el.querySelector(".dl-mini-view"),m=-P.x/P.k,L=-P.y/P.k;ge.el.hidden=m<=1&&L<=1&&m+n/P.k>=O.W-1&&L+o/P.k>=O.H-1,Object.assign(p.style,{left:-P.x/P.k*d+"px",top:-P.y/P.k*d+"px",width:n/P.k*d+"px",height:o/P.k*d+"px"}),ge.el.querySelectorAll(".dl-mini-dot").forEach(N=>N.remove());for(let N of ge.dots){let _=O.boxes.get(N);if(!_)continue;let U=document.createElement("span");U.className="dl-mini-dot",Object.assign(U.style,{left:(_.x+_.w/2)*d+"px",top:(_.y+_.h/2)*d+"px"}),ge.el.append(U)}}let Rr=n=>{let o=ge.el.getBoundingClientRect(),{w:d,h:p}=Me();P.x=d/2-(n.clientX-o.left)/ge.s*P.k,P.y=p/2-(n.clientY-o.top)/ge.s*P.k,ye(!1)};ge.el.addEventListener("pointerdown",n=>{n.stopPropagation(),ge.el.setPointerCapture(n.pointerId),Rr(n),ge.el.onpointermove=Rr}),ge.el.addEventListener("pointerup",()=>{ge.el.onpointermove=null});let Ae=null,Ir=n=>{let d=Y.legend.get(n)?.name??n;return d[0].toUpperCase()+d.slice(1).toLowerCase()};function _r(){let n=H(".dl-legend"),o={};for(let p of R.nodes.values()){let m=$t(p);m&&(o[m]=(o[m]??0)+1)}let d=Object.values(R.classes);n.hidden=!d.length,n.innerHTML=d.map(p=>`<button type="button" class="dl-chip" data-cls="${e(p.name)}" style="--k:${e(p.hue)}" aria-pressed="${Ae===p.name}" title="${e(Y.legend.get(p.name)?.meaning??"")}"><i></i>${e(Ir(p.name))} <em>${o[p.name]??0}</em></button>`).join("")+'<div class="dl-legend-note"></div>',Ae&&Jt(Ae)}function Jt(n){if(Ae=n,f.querySelectorAll(".dl-chip").forEach(o=>o.setAttribute("aria-pressed",String(o.dataset.cls===n))),H(".dl-legend-note").textContent=n?Y.legend.get(n)?.meaning??"":"",!n){ne[D.mode].refresh();return}Je({nodes:[...R.nodes.values()].filter(o=>$t(o)===n).map(o=>o.id)})}H(".dl-legend").addEventListener("click",n=>{let o=n.target.closest(".dl-chip");o&&Jt(Ae===o.dataset.cls?null:o.dataset.cls)});let Pe=H(".dl-find input"),Fr=H(".dl-find ul"),Oe=[],Ze=0;function Br(){let n=Pe.value.trim().toLowerCase();Oe=n?[...R.nodes.values()].filter(o=>(o.id+" "+s(o.text)).toLowerCase().includes(n)).slice(0,8):[],Ze=0,Zt(),Oe.length?Je({nodes:Oe.map(o=>o.id)}):ne[D.mode].refresh()}let Zt=()=>{Fr.innerHTML=Oe.map((n,o)=>`<li role="option" data-id="${e(n.id)}" aria-selected="${o===Ze}"><span class="dl-id">${e(Bt(n.id))}</span>${e(He(n.id))}</li>`).join("")};function Wr(n){Pe.value="",Oe=[],Zt(),Pe.blur(),ne[D.mode].go(n)}Pe.addEventListener("input",Br),Pe.addEventListener("keydown",n=>{n.key==="ArrowDown"||n.key==="ArrowUp"?(n.preventDefault(),Ze=(Ze+(n.key==="ArrowDown"?1:-1)+Oe.length)%Math.max(1,Oe.length),Zt()):n.key==="Enter"&&Oe[Ze]?Wr(Oe[Ze].id):n.key==="Escape"&&(Pe.value="",Br(),Pe.blur())}),Fr.addEventListener("pointerdown",n=>{let o=n.target.closest("li");o&&(n.preventDefault(),Wr(o.dataset.id))});function Xt(n){let o=R.nodes.get(n),d=$t(o),p=Wn(n),m=d&&Y.legend.get(d)?.meaning;return`<div class="dl-card" ${d?`style="--k:${e(R.classes[d].hue)}"`:""}><div class="dl-card-top">${d?`<i></i>${e(Ir(d))}`:"Step"}<span class="dl-id">${e(Bt(n))}</span></div><h2>${e(He(n))}</h2>${p?`<div class="dl-sub">${e(p)}</div>`:""}${m?`<div class="dl-mean">${e(m)}</div>`:""}</div>`}function Kr(n,o){return n.length?`<h3>${o==="out"?"Leads to":"Comes from"}</h3><ul class="dl-links">`+n.map(d=>{let p=o==="out"?d.end:d.start;return`<li><button type="button" data-go="${e(p)}"><small title="${e(d.text)}">${e(d.text||(o==="out"?"then":"after"))}</small><span>${e(He(p))}</span></button></li>`}).join("")+"</ul>":""}function Qt(n,o){if(!g.md)return"";let{key:d,via:p}=Ft(n);if(!d)return"";let m=Y.rowsFor(d),L=Y.pathFor(d);if(!m.length&&!L.length)return"";let N=U=>/^(#|mark)$/i.test(U),_=({t:U,r:oe})=>`<section><header><span>${e(U.section.replace(/^[\dA-Z]+\.\s*/,""))}</span>${g.file?`<a href="${e(g.file)}#${e(U.anchor)}" target="_blank" rel="noopener" title="Open this part of the doc">Open</a>`:""}</header><dl class="dl-kv">${oe.map((se,pe)=>se&&!N(U.headers[pe]??"")?`<dt>${e(U.headers[pe]??"")}</dt><dd>${t(se)}</dd>`:"").join("")}</dl></section>`;return`<h3>From the doc${p?`, via ${e(d)}`:""}</h3><div class="dl-src">`+(L.length?`<section><header><span>The path</span></header><ul class="dl-steps">${L.map(U=>`<li>${t(U)}</li>`).join("")}</ul></section>`:"")+m.slice(0,o).map(_).join("")+"</div>"+(m.length>o?`<button type="button" class="dl-more" data-more="1">Show ${m.length-o} more</button>`:"")}xe.addEventListener("click",n=>{let o=n.target.closest("[data-go]");if(o)return ne[D.mode].go(o.dataset.go);n.target.closest("[data-more]")&&(ne[D.mode].cap=99,ne[D.mode].panel())});let ne={},Se={sel:null,hov:null};ne.navigate={cap:3,refresh(){let n=Se.hov??Se.sel,o=[Se.sel,Se.hov].filter(Boolean);Je(n?{...qr(n),sel:o}:{sel:o}),Fe.textContent=""},hover(n){Ae||Pe.value||(Se.hov=n,this.refresh())},click(n){Se.sel=n,this.cap=3,this.refresh(),this.panel()},go(n){this.click(n),st(n)},background(){Se.sel=null,this.refresh(),this.panel()},panel(){let n=Se.sel;xe.innerHTML=n?Xt(n)+Kr(R.out.get(n)??[],"out")+Kr(R.in.get(n)??[],"in")+Qt(n,this.cap):'<p class="dl-empty">Hover a step to see what it connects to. Click one to read about it here.</p><div class="dl-tip"><kbd>/</kbd> find \xB7 drag a box to move it \xB7 <kbd>w</kbd> fit width \xB7 <kbd>f</kbd> see it all</div>'},enter(){this.refresh(),this.panel()}};let we={sel:null,scope:S.get("scope","after")},Yn=[["near","Next to it"],["after","After"],["before","Before"],["both","Both ways"]];function er(){let n=we.sel;if(we.scope==="near"){let L=qr(n);return{nodes:new Set(L.nodes),edges:L.edges,after:(R.out.get(n)??[]).map(N=>[N.end,1]),before:(R.in.get(n)??[]).map(N=>[N.start,1])}}let o={nodes:new Map,edges:new Set},d=we.scope!=="before"?Wt(n,"out"):o,p=we.scope!=="after"?Wt(n,"in"):o,m=L=>[...L].filter(([N])=>N!==n).sort((N,_)=>N[1]-_[1]);return{nodes:new Set([n,...d.nodes.keys(),...p.nodes.keys()]),edges:[...d.edges,...p.edges],after:m(d.nodes),before:m(p.nodes)}}ne.focus={cap:3,refresh(){if(!we.sel){Je({}),Fe.textContent="Click a step to focus on it";return}Fe.textContent="";let n=er();Je({nodes:[...n.nodes],edges:n.edges,how:"hide",sel:[we.sel]})},click(n){this.go(n)},go(n){we.sel=n,this.cap=3,this.refresh(),this.panel();let o=Un(er().nodes),d=O.boxes.get(n),{w:p,h:m}=Me();o&&Math.min((p-160)/o.w,(m-160)/o.h)>=Ue?Gn(o):d&&(P.k=Ue,P.x=p/2-(d.x+d.w/2)*P.k,P.y=m*.22-(d.y+d.h/2)*P.k,ye(!0))},background(){we.sel=null,this.refresh(),this.panel()},panel(){let n=we.sel;if(!n){xe.innerHTML='<p class="dl-empty">Click a step. Everything that does not relate to it fades, so you read only its part of the flow.</p><div class="dl-tip"><kbd>Esc</kbd> lets go</div>';return}let o=er(),d=(p,m)=>p.length?`<h3>${m} \xB7 ${p.length}</h3><ul class="dl-links">${p.map(([L,N])=>`<li><button type="button" data-go="${e(L)}"><small>${N===1?"next":N+" steps"}</small><span>${e(He(L))}</span></button></li>`).join("")}</ul>`:"";xe.innerHTML=Xt(n)+`<div class="dl-scope" role="group" aria-label="How far to follow">${Yn.map(([p,m])=>`<button type="button" data-scope="${p}" aria-pressed="${we.scope===p}">${m}</button>`).join("")}</div>`+d(o.before,"Before it")+d(o.after,"After it")+Qt(n,this.cap)},enter(){this.refresh(),this.panel()}},xe.addEventListener("click",n=>{let o=n.target.closest("[data-scope]");o&&(we.scope=o.dataset.scope,S.set("scope",we.scope),ne.focus.go(we.sel))});let X={at:null,hist:[]},Jn=()=>[...R.nodes.keys()].find(n=>!(R.in.get(n)??[]).length)??[...R.nodes.keys()][0];function Vr(n){let o=R.out.get(n)??[];if(o.length<2)return 0;let d=new Set(X.hist),p=m=>(d.has(m.end)?-1e6:0)+(m.text?0:1e3)+Wt(m.end,"out").nodes.size;return o.reduce((m,L,N)=>p(L)>p(o[m])?N:m,0)}let Zn=()=>X.hist.map((n,o)=>(R.out.get(n)??[]).find(d=>d.end===(X.hist[o+1]??X.at))?.id).filter(Boolean);ne.walkthrough={cap:2,refresh(){X.at??=Jn();let n=R.out.get(X.at)??[];Fe.textContent="",Je({nodes:[...X.hist,X.at,...n.map(o=>o.end)],edges:n.map(o=>o.id),trail:Zn(),cur:X.at})},step(n,o=!0){o&&X.hist.push(X.at),X.at=n,this.cap=2,this.refresh(),this.panel(),st(n)},next(n=Vr(X.at)){let o=R.out.get(X.at)??[];o[n]&&this.step(o[n].end)},back(){X.hist.length&&(X.at=X.hist.pop(),this.refresh(),this.panel(),st(X.at))},toChoice(){for(;X.hist.length;)if(this.back(),(R.out.get(X.at)??[]).length>1)return},restart(){X.hist=[],X.at=null,this.refresh(),this.panel(),st(X.at,1)},click(n){if(n===X.at)return;let o=(R.out.get(X.at)??[]).findIndex(d=>d.end===n);o>=0?this.next(o):this.step(n)},go(n){this.step(n)},background(){},panel(){let n=X.at,o=R.out.get(n)??[],d=Vr(n),p=o.length?`<h3>${o.length>1?"Choose what happens":"Then"}</h3><div class="dl-choices">${o.map((m,L)=>`<button type="button" class="dl-choice${o.length>1&&L===d?" dl-main-choice":""}" data-choice="${L}" ${o.length>1&&L===d?'title="The main path: \u2192 takes this one"':""}><kbd>${o.length>1?L+1:"\u2192"}</kbd><span>${e(m.text||He(m.end))}${m.text?`<small>to ${e(He(m.end))}</small>`:""}</span></button>`).join("")}</div>`:'<h3>End of this path</h3><p class="dl-empty">Nothing comes after this step.</p>';xe.innerHTML=`<h3 style="margin-top:0">Step ${X.hist.length+1}</h3>`+Xt(n)+p+`<div class="dl-nav"><button type="button" class="dl-btn" data-walk="back" ${X.hist.length?"":"disabled"}>\u2190 Back</button><button type="button" class="dl-btn" data-walk="choice" ${X.hist.length?"":"disabled"}>Last choice</button><button type="button" class="dl-btn" data-walk="restart">Start over</button></div>`+Qt(n,this.cap)+`<h3>Path so far</h3><div class="dl-trailbar">${[...X.hist,n].map((m,L,N)=>`<button type="button" data-crumb="${L}" ${L===N.length-1?'aria-current="step"':""} title="${e(He(m))}">${e(Bt(m))}</button>`).join("")}</div><div class="dl-tip"><kbd>\u2192</kbd> next on the main path \xB7 <kbd>\u2190</kbd> back \xB7 a number picks a branch</div>`},enter(){this.refresh(),this.panel(),X.at&&st(X.at)}},xe.addEventListener("click",n=>{let o=n.target.closest("[data-choice]");if(o)return ne.walkthrough.next(+o.dataset.choice);let d=n.target.closest("[data-walk]");if(d)return{back:()=>ne.walkthrough.back(),choice:()=>ne.walkthrough.toChoice(),restart:()=>ne.walkthrough.restart()}[d.dataset.walk]();let p=n.target.closest("[data-crumb]");if(p&&+p.dataset.crumb<X.hist.length){let m=+p.dataset.crumb;X.at=X.hist[m],X.hist=X.hist.slice(0,m),ne.walkthrough.step(X.at,!1)}});function Gr(){let n=O.svg,o=n.cloneNode(!0),d=n.querySelectorAll("*"),p=o.querySelectorAll("*"),m=["fill","stroke","stroke-width","opacity","color","font-family","font-size","font-weight","line-height","background-color","border-radius","box-shadow","rx","ry","display","margin-top"];d.forEach((_,U)=>{let oe=getComputedStyle(_);p[U].setAttribute("style",m.map(se=>`${se}:${oe.getPropertyValue(se)}`).join(";"))}),o.querySelectorAll(".dl-guides, .dl-ehit").forEach(_=>_.remove()),o.classList.remove("dl-dim","dl-hide","dl-ehovering");let L=document.createElementNS("http://www.w3.org/2000/svg","rect"),N=n.viewBox.baseVal;return Object.entries({x:N.x,y:N.y,width:N.width,height:N.height,fill:getComputedStyle(J).backgroundColor}).forEach(([_,U])=>L.setAttribute(_,U)),o.prepend(L),o.setAttribute("xmlns","http://www.w3.org/2000/svg"),new XMLSerializer().serializeToString(o)}function Xn(n,o){let d=document.createElement("a");d.href=URL.createObjectURL(n),d.download=o,d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),2e3)}let Qn=()=>(g.name??"diagram").replace(/[^\w.-]+/g,"-");function Ur(){return new Promise((n,o)=>{let d=new Image,p=2;d.onload=()=>{let m=document.createElement("canvas");m.width=Math.round(O.W*p),m.height=Math.round(O.H*p);let L=m.getContext("2d");L.scale(p,p),L.drawImage(d,0,0,O.W,O.H),n(m)},d.onerror=()=>o(new Error("the picture would not draw")),d.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(Gr())})}let Yr=(n,o,d)=>new Promise((p,m)=>n.toBlob(L=>L?p(L):m(new Error("the browser made no image")),o,d));async function ei(n){let o=new Uint8Array(await(await Yr(n,"image/jpeg",.92)).arrayBuffer()),d=+O.W.toFixed(2),p=+O.H.toFixed(2),m=new TextEncoder,L=[],N=[],_=0,U=A=>{let K=typeof A=="string"?m.encode(A):A;L.push(K),_+=K.length},oe=(A,K)=>{N[A]=_,U(`${A} 0 obj
`),K(),U(`
endobj
`)},se=`q ${d} 0 0 ${p} 0 0 cm /Im0 Do Q`;U(`%PDF-1.4
`),oe(1,()=>U("<< /Type /Catalog /Pages 2 0 R >>")),oe(2,()=>U("<< /Type /Pages /Kids [3 0 R] /Count 1 >>")),oe(3,()=>U(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${d} ${p}] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>`)),oe(4,()=>U(`<< /Length ${se.length} >>
stream
${se}
endstream`)),oe(5,()=>{U(`<< /Type /XObject /Subtype /Image /Width ${n.width} /Height ${n.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${o.length} >>
stream
`),U(o),U(`
endstream`)});let pe=_;return U(`xref
0 6
0000000000 65535 f 
${[1,2,3,4,5].map(A=>String(N[A]).padStart(10,"0")+` 00000 n 
`).join("")}trailer
<< /Size 6 /Root 1 0 R >>
startxref
${pe}
%%EOF
`),new Blob(L,{type:"application/pdf"})}async function ti(n){let o=Qn()+"."+n,d={svg:"SVG",png:"PNG",pdf:"PDF",md:"Markdown",txt:"text"}[n];Ge(`Preparing ${d}\u2026`,!0),await new Promise(p=>requestAnimationFrame(()=>setTimeout(p)));try{let p;n==="svg"?p=new Blob([Gr()],{type:"image/svg+xml"}):n==="png"?p=await Yr(await Ur(),"image/png"):n==="pdf"?p=await ei(await Ur()):n==="md"?p=new Blob([`${g.name?`# ${g.name}

`:""}\`\`\`mermaid
${g.src.replace(/\n?$/,`
`)}\`\`\`
`],{type:"text/markdown"}):p=new Blob([g.src],{type:"text/plain"}),Xn(p,o),Ge(`Saved ${o}`)}catch(p){Ge(`${d} failed: ${p.message}. SVG still works`)}}async function ri(n){if(n==="copy"){try{await navigator.clipboard.writeText(g.src),Ge("Mermaid copied")}catch{Ge("Copy was blocked by the browser")}return}if(n==="reset"){Be={},S.set(Kt(),Be),Ut(),ne[D.mode].refresh(),Ge("Boxes back where the layout put them");return}if(n==="expand"){typeof g.expand=="function"?g.expand({...g,compact:!1,expand:!1}):ni();return}if(n==="panel")return Jr(f.classList.contains("dl-panel-off"));if(n==="raw")return ai(!f.classList.contains("dl-raw-on"));if(n==="close")return g.onClose?.();g.onTool?.(n,f.querySelector(`[data-act="${n}"]`))}H(".dl-acts").addEventListener("click",n=>{let o=n.target.closest("[data-export]");if(o){Xe(),ti(o.dataset.export);return}let d=n.target.closest("[data-act]");d&&ri(d.dataset.act)});function Xe(n){f.querySelectorAll(".dl-menu").forEach(o=>{o!==n&&(o.querySelector(".dl-menu-list").hidden=!0,o.querySelector(".dl-menu-btn").setAttribute("aria-expanded","false"))})}f.addEventListener("click",n=>{let o=n.target.closest(".dl-menu-btn");if(o){let d=o.closest(".dl-menu"),p=d.querySelector(".dl-menu-list");if(Xe(d),p.hidden=!p.hidden,o.setAttribute("aria-expanded",String(!p.hidden)),!p.hidden){let m=o.getBoundingClientRect(),L=p.offsetWidth,N=innerHeight-m.bottom>p.offsetHeight+12;Object.assign(p.style,{position:"fixed",top:(N?m.bottom+6:Math.max(8,m.top-6-p.offsetHeight))+"px",left:Math.max(8,Math.min(innerWidth-L-8,d.closest(".dl-opts")?m.left:m.right-L))+"px",right:"auto"})}return}n.target.closest(".dl-menu-list [data-v]")&&Xe()}),document.addEventListener("pointerdown",n=>{n.target.closest?.(".dl-menu")||Xe()},!0),document.addEventListener("scroll",()=>Xe(),!0);function Jr(n){f.classList.toggle("dl-panel-off",!n),H('[data-act="panel"]')?.setAttribute("aria-pressed",String(n)),S.set("panel",n)}let Zr=n=>{f.style.setProperty("--dl-panel",Math.round(n)+"px")};S.get("panelW",0)&&Zr(S.get("panelW",320)),!M&&S.get("panel",!0)===!1&&Jr(!1),H(".dl-resize").addEventListener("pointerdown",n=>{n.preventDefault();let o=H(".dl-main").getBoundingClientRect(),d=n.currentTarget;d.setPointerCapture(n.pointerId),f.classList.add("dl-resizing");let p=L=>Zr(Math.max(240,Math.min(o.width*.6,o.right-L.clientX))),m=()=>{d.removeEventListener("pointermove",p),d.removeEventListener("pointerup",m),f.classList.remove("dl-resizing"),S.set("panelW",parseInt(f.style.getPropertyValue("--dl-panel"),10))};d.addEventListener("pointermove",p),d.addEventListener("pointerup",m)});function ai(n){let o=H(".dl-raw");n&&(o.textContent=g.src),o.hidden=!n,f.classList.toggle("dl-raw-on",n);let d=H('[data-act="raw"]');d.setAttribute("aria-pressed",String(n)),d.title=d.ariaLabel=n?"Show the diagram":"Show the mermaid text"}function ni(){let n=document.createElement("div");n.className="dl-modal";let o=document.createElement("div");n.append(o),document.body.append(n);let d=()=>{n.remove(),document.removeEventListener("keydown",p,!0)},p=m=>{m.key==="Escape"&&!m.target.closest?.("input")&&(m.stopPropagation(),d())};document.addEventListener("keydown",p,!0),n.addEventListener("pointerdown",m=>{m.target===n&&d()}),F(o,{...g,compact:!1,expand:!1,height:"100%"})}function tr(n){ne[n]||(n="navigate"),D.mode=n,S.set("mode",n),f.querySelectorAll(".dl-modes [data-mode]").forEach(o=>o.setAttribute("aria-selected",String(o.dataset.mode===n))),Ae=null,_r(),Se.hov=null,ne[n].enter()}function Xr(){J.dataset.style=D.style,f.querySelectorAll("[data-opt]").forEach(n=>n.querySelectorAll("button[data-v]").forEach(o=>o.setAttribute(o.role==="menuitemradio"?"aria-checked":"aria-pressed",String(D[n.dataset.opt]===o.dataset.v))))}async function Qr(n,o){if(D[n]=o,S.set(n,o),Xr(),n!=="style"){if(n==="edges"){for(let d of O.edges.keys())Gt(d);Lt();return}await Vt()&&(lt(!1),ne[D.mode].enter())}}f.querySelector(".dl-modes")?.addEventListener("click",n=>{let o=n.target.closest("[data-mode]");o&&tr(o.dataset.mode)}),f.querySelector(".dl-opts").addEventListener("click",n=>{let o=n.target.closest("[data-opt] button[data-v]");o&&Qr(o.closest("[data-opt]").dataset.opt,o.dataset.v)}),H(".dl-zoom").addEventListener("click",n=>{let o=n.target.closest("[data-z]");if(!o)return;let{w:d,h:p}=Me();({in:()=>Ye(d/2,p/2,1.25),out:()=>Ye(d/2,p/2,.8),one:()=>Ye(d/2,p/2,1/P.k),width:()=>Yt(),all:()=>Or()})[o.dataset.z]()});let ii=n=>{if(x!==v||!f.isConnected||n.target.closest?.("input, textarea, [contenteditable]")||n.metaKey||n.ctrlKey||n.altKey||M&&!f.contains(document.activeElement)||f.closest(".dl-modal")==null&&document.querySelector(".dl-modal"))return;let{w:o,h:d}=Me(),p=n.key,m=()=>{n.preventDefault(),n.stopPropagation()};if(p==="Escape"&&f.querySelector(".dl-menu-list:not([hidden])")){m(),Xe();return}if(p==="/"&&!M){m(),Pe.focus();return}if(p==="Escape"&&(Ae||Se.sel||we.sel)){m(),Ae?Jt(null):ne[D.mode].background();return}if(p==="f")return m(),Or();if(p==="w")return m(),Yt();if(p==="+"||p==="=")return m(),Ye(o/2,d/2,1.25);if(p==="-")return m(),Ye(o/2,d/2,.8);D.mode==="walkthrough"&&(p==="ArrowRight"||p===" "?(m(),ne.walkthrough.next()):p==="ArrowLeft"||p==="Backspace"?(m(),ne.walkthrough.back()):/^[1-9]$/.test(p)&&(m(),ne.walkthrough.next(+p-1)))};document.addEventListener("keydown",ii,!0),new MutationObserver(()=>{if(!f.isConnected)return;let n=f.dataset.tone;w(),!R.flow&&n!==f.dataset.tone?Vt().then(o=>o&&lt(!1)):Lt()}).observe(ae,{attributes:!0,attributeFilter:["data-theme"]}),new ResizeObserver(()=>{O.svg&&Et()}).observe(J);function lt(n){if(!M){let{w:m,h:L}=Me(),N=Math.min(1.15,(m-64)/O.W,(L-120)/O.H);return N<Ue?Yt(n):(P.k=N,P.x=(m-O.W*N)/2,P.y=56+(L-120-O.H*N)/2,ye(n))}let o=J.clientWidth,d=Math.max(Ue,Math.min(1,(o-32)/O.W)),p=Math.min(Math.round(O.H*d+32),Math.round(innerHeight*.7));f.style.setProperty("--dl-height",`${p+H(".dl-top").offsetHeight+2}px`),P.k=d,P.x=Math.max(16,(o-O.W*d)/2),P.y=16,ye(n)}function rr(n){J.querySelector(".dl-msg")?.remove(),J.insertAdjacentHTML("beforeend",`<div class="dl-msg">Could not render this diagram: ${e(n?.message??n)}</div>`),g.onError?.(n)}return(async()=>{try{await Kn()}catch(d){rr(d);return}let n=H(".dl-subtitle"),o=(d,p)=>`${d} ${p}${d===1?"":"s"}`;n&&(n.textContent=[g.subtitle,R.flow?`${o(R.nodes.size,"step")}, ${o(R.edges.length,"link")}`:"Mermaid diagram"].filter(Boolean).join(" \xB7 ")),Xr(),await Vt()&&(lt(!1),tr(D.mode)),f.dataset.ready="1",g.onReady?.(O.svg)})(),{root:f,setMode:tr,setOpt:Qr,view:D,fit:()=>lt(!0)}}window.MermaidLab={mount:F}})();var un=1280,Io=2400,_o=12,Fo=e=>typeof e=="number"&&e>=0&&e<=1;function xn(e){return Array.isArray(e)?e.filter(t=>!!t&&[t.x,t.y,t.w,t.h].every(Fo)&&t.x+t.w<=1.001&&t.y+t.h<=1.001).slice(0,_o).map(t=>({x:t.x,y:t.y,w:t.w,h:t.h,label:typeof t.label=="string"?t.label:void 0})):[]}function wn(e,t){let r=typeof t=="string"?t:t?.src;if(typeof r!="string")return null;let a=/\.html?$/i.test(r),i=typeof t=="object"&&!a?xn(t.marks):[],s=l=>i.length?{...l,marks:i}:l;return/^https?:\/\//.test(r)?a?null:s({src:r,name:r.split("/").pop()||r,kind:"img"}):!r||r.startsWith("/")||r.split(/[\\/]/).includes("..")||/^[a-z]+:/i.test(r)?null:s({src:e+r.split("/").map(encodeURIComponent).join("/"),name:r,kind:a?"html":"img"})}var $r=e=>`<span class="fe-dv-marks" aria-hidden="true">${e.map((t,r)=>`<span class="fe-dv-mark" style="--x:${t.x};--y:${t.y};--w:${t.w};--h:${t.h}"${t.label?` title="${h(t.label)}"`:""}><b>${r+1}</b></span>`).join("")}</span>`,Bo=e=>e.some(t=>t.label)?`<figcaption class="fe-dv-mark-key">${e.map((t,r)=>`<span><b>${r+1}</b>${h(t.label??"")}</span>`).join("")}</figcaption>`:"";function Wo(e,t){let r=t.offsetParent;if(!r||!e.naturalWidth)return;let a=e.getBoundingClientRect(),i=r.getBoundingClientRect(),s=Math.min(a.width/e.naturalWidth,a.height/e.naturalHeight),l=e.naturalWidth*s,c=e.naturalHeight*s;t.style.left=`${a.left-i.left+r.scrollLeft+(a.width-l)/2}px`,t.style.top=`${a.top-i.top+r.scrollTop+(a.height-c)/2}px`,t.style.width=`${l}px`,t.style.height=`${c}px`}function Ko(e,t){let r=()=>Wo(e,t);e.complete?r():e.addEventListener("load",r,{once:!0}),new ResizeObserver(r).observe(e)}var $e=(e,t,r,a="")=>`<button type="button" class="btn" data-icon data-size="sm" data-media="${e}" title="${h(r)}" aria-label="${h(r)}"${a}>${t}</button>`;function Mr(e,t=!1){let r=e.kind==="html"?`<div class="fe-dv-frame"><iframe sandbox="allow-scripts" src="${h(e.src)}" title="${h(e.name)}" loading="lazy" tabindex="-1"></iframe></div>`:`<img src="${h(e.src)}" alt="${h(e.name)}" loading="lazy">${e.marks?$r(e.marks):""}`;return`<figure class="fe-dv-media" data-kind="${e.kind}" data-src="${h(e.src)}" data-name="${h(e.name)}"${e.marks?` data-marks="${h(JSON.stringify(e.marks))}"`:""}>
    ${r}
    <span class="fe-dv-media-acts">
      ${e.marks?$e("marks",b.eye,"Show or hide the marks",' aria-pressed="true"'):""}
      ${e.kind==="img"?$e("zoom",b.zoomIn,"Grow to the full row, or shrink back"):""}
      ${$e("focus",b.size,"Open large; \u2190 \u2192 go to the next")}
      ${t?$e("compare",ft.column,"Compare with another side by side",' aria-pressed="false"'):""}
    </span>
    ${e.marks?Bo(e.marks):""}
  </figure>`}function Sr(e){return e.length?`<div class="fe-dv-strip" data-media-set>${e.map(t=>Mr(t)).join("")}</div>`:""}var Vo=e=>[...e.querySelectorAll(".fe-dv-media")];function Go(e,t){let r=t.slice(0,e.length).toLowerCase()===e.toLowerCase()?t.slice(e.length):"";return/^[.):]\s+\S/.test(r)?r.replace(/^[.):]\s+/,""):t}var yr=e=>{let t=e.dataset.marks?xn(JSON.parse(e.dataset.marks)):[],r=e.closest("[data-media-choice]"),a=r?{code:r.dataset.mediaChoice,label:Go(r.dataset.mediaChoice,r.dataset.mediaName??""),rec:"mediaRec"in r.dataset}:void 0;return{src:e.dataset.src,name:e.dataset.name,kind:e.dataset.kind,...t.length?{marks:t}:{},...a?{cat:a}:{}}},Uo=()=>matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";function Yo(e){let t=!e.classList.contains("zoomed");e.classList.toggle("zoomed",t);let r=e.closest("[data-media-label]");r?.classList.toggle("zoomed",!!r.querySelector(".fe-dv-media.zoomed")),t&&requestAnimationFrame(()=>e.scrollIntoView({block:"nearest",behavior:Uo()}))}function yn(e){let t=[...e.querySelectorAll(".zoomed")];return t.forEach(r=>r.classList.remove("zoomed")),t.length>0}var Ve=null,kr=!0;function kn(e,t){kr=t,e.classList.toggle("marks-off",!t)}fe("dp-view-step",e=>Ve?.step?.(e==="\u2190"?-1:1),()=>!!Ve?.layer.open);function $n(e,t){let r=document.createElement("div");return r.className="fe-dlg fe-dv-view",r.innerHTML=`<div class="fe-dlg-bg scrim"></div>
    <div class="panel fe-dv-view-box" role="dialog" aria-label="${h(t)}" tabindex="-1">
      <header class="bar fe-dv-view-head"><span class="fe-dv-view-titles"><b class="fe-dv-view-title">${h(e)}</b><span class="fe-dv-view-sub" hidden></span></span><span class="fe-dv-view-tools"></span>${$e("close",b.close,"Close (Esc)")}</header>
      <div class="fe-dv-view-body"></div>
    </div>`,(document.getElementById("fe")??document.body).append(r),{root:r,body:r.querySelector(".fe-dv-view-body"),head:r.querySelector(".fe-dv-view-head")}}function Mn(e,t){let r=Le(e,{kind:"dialog",place:"none",focus:e.querySelector(".fe-dv-view-box"),backdrop:e.querySelector(".fe-dlg-bg"),onClose:()=>{e.remove(),Ve=null,t?.()}});return e.querySelector('[data-media="close"]').addEventListener("click",()=>r.close("api")),r}function Jo(e,t=!1){let r=[];e.forEach((i,s)=>{let l=r[r.length-1];l&&l.cat?.code===i.cat?.code?l.at.push(s):r.push({cat:i.cat,at:[s]})});let a=i=>{let s=e[i];return`<button type="button" class="fe-dv-thumb" data-at="${i}" title="${h(s.name)}" aria-label="${h(`${s.cat?`${s.cat.label}: `:""}${s.name}`)}">${s.kind==="img"?`<img src="${h(s.src)}" alt="" loading="lazy" draggable="false">`:`<span class="fe-dv-thumb-mock">${h(s.name)}</span>`}</button>`};return r.map(i=>`<section class="fe-dv-rail-grp"${i.cat?` data-code="${h(i.cat.code)}"`:""}>
      ${i.cat?`<header class="fe-dv-rail-head" title="${h(i.cat.label)}">${t?`<button type="button" class="fe-dv-rail-pick" role="radio" aria-checked="false" data-pick="${h(i.cat.code)}" title="Choose ${h(i.cat.label)}"><i></i><span class="badge" data-size="sm" data-tone="quiet">${h(i.cat.code)}</span><span class="fe-dv-rail-name">${nr(i.cat.label)}</span></button>`:`<span class="badge" data-size="sm" data-tone="quiet">${h(i.cat.code)}</span><span class="fe-dv-rail-name">${nr(i.cat.label)}</span>`}</header>`:""}
      <div class="fe-dv-rail-thumbs">${i.at.map(a).join("")}</div>
    </section>`).join("")}function Zo(e,t){let r=[...t.querySelectorAll('input[type="radio"]')],a=()=>{let c=r.find(u=>u.checked)?.value;e.querySelectorAll("[data-pick]").forEach(u=>u.setAttribute("aria-checked",String(u.dataset.pick===c)))};e.addEventListener("click",c=>{let u=c.target.closest("[data-pick]");u&&(r.find(x=>x.value===u.dataset.pick)?.click(),a())}),t.addEventListener("change",a),a();let i=t.querySelector("textarea[data-note]");if(!i)return;let s=document.createElement("label");s.className="fe-dv-rail-note",s.innerHTML=`<textarea class="tb" rows="2" placeholder="A note for Claude" aria-label="Note on this question"></textarea>${wt}`,e.append(s);let l=s.querySelector("textarea");l.value=i.value,l.addEventListener("keydown",c=>{c.key!=="Escape"&&c.stopPropagation()}),l.addEventListener("input",()=>{i.value=l.value,l.value.trim()&&t.querySelector(".fe-dp-note")?.removeAttribute("hidden"),i.dispatchEvent(new Event("input",{bubbles:!0}))}),i.addEventListener("input",()=>{document.activeElement!==l&&(l.value=i.value)})}function vn(e,t,r,a){Ve?.layer.close("replaced");let{root:i,body:s,head:l}=$n("","Large view"),c=document.createElement("nav");if(e.length>1){let v=document.createElement("div");v.className="fe-dv-view-row",c.className="fe-dv-rail",c.setAttribute("aria-label","Everything in this set"),c.innerHTML=Jo(e,!!a?.querySelector('input[type="radio"]')),s.replaceWith(v),v.append(c,s),a&&Zo(c,a)}let u=l.querySelector(".fe-dv-view-title"),x=l.querySelector(".fe-dv-view-sub"),k=null,y,$=e.some(v=>v.marks);l.querySelector(".fe-dv-view-tools").innerHTML=($?$e("marks",b.eye,"Show or hide the marks",' aria-pressed="true"'):"")+(e.length>1?$e("prev",b.prev,"Previous (\u2190)")+$e("next",b.next,"Next (\u2192)"):"");let q=l.querySelector('[data-media="marks"]');i.classList.toggle("marks-off",!kr),q?.setAttribute("aria-pressed",String(kr));let F=t,f=()=>{let v=e[F],T=e.length>1?`${F+1} of ${e.length}`:"";if(v.cat){let M=e.filter(S=>S.cat?.code===v.cat.code);u.innerHTML=`<span class="badge" data-size="sm" data-tone="quiet">${h(v.cat.code)}</span> <span class="fe-dv-view-name">${h(v.cat.label)}</span>${v.cat.rec?' <span class="badge fe-dp-rec" data-size="sm" data-tone="quiet">Recommended</span>':""}`,u.title=v.cat.label,x.textContent=[v.name,M.length>1?`${M.indexOf(v)+1} of ${M.length} in this choice`:"",T].filter(Boolean).join(" \xB7 "),x.hidden=!1}else u.textContent=T?`${v.name} \xB7 ${T}`:v.name;c.querySelectorAll(".fe-dv-thumb").forEach(M=>{M.dataset.at===String(F)?(M.setAttribute("aria-current","true"),M.scrollIntoView({block:"nearest"})):M.removeAttribute("aria-current")}),s.dataset.kind=v.kind,q&&(q.hidden=!v.marks),k&&(y=k.state()),k=null,v.kind==="html"?s.innerHTML=`<iframe class="fe-dv-view-frame" sandbox="allow-scripts" src="${h(v.src)}" title="${h(v.name)}"></iframe>`:(s.innerHTML='<div class="fe-ql-imgwrap"></div>',k=mn(s.firstElementChild,{href:v.src,name:v.name,path:decodeURIComponent(new URL(v.src,location.href).pathname),notify:r,start:y,openMore:typeof chrome>"u"||!chrome.runtime?.id?void 0:M=>fn(M,decodeURIComponent(new URL(v.src,location.href).pathname),!1,cn(Ra()),r),openNative:M=>typeof chrome>"u"||!chrome.runtime?.id?Promise.resolve(!1):new Promise(S=>chrome.runtime.sendMessage({type:"bfb-native-oneshot",host:"com.better_file_browser.ghostty",payload:{action:"open_file",path:M}},z=>S(!chrome.runtime.lastError&&!!z?.ok&&z.response?.success===!0)))}),v.marks&&s.querySelector(".fe-ql-imgsizer")?.insertAdjacentHTML("beforeend",$r(v.marks)))},g=v=>{e.length>1&&(F=(F+v+e.length)%e.length,f())};l.querySelector('[data-media="prev"]')?.addEventListener("click",()=>g(-1)),l.querySelector('[data-media="next"]')?.addEventListener("click",()=>g(1)),c.addEventListener("click",v=>{let T=v.target.closest(".fe-dv-thumb");T&&(F=Number(T.dataset.at),f())}),i.addEventListener("wheel",v=>{(v.ctrlKey||v.metaKey)&&v.preventDefault()},{passive:!1}),q?.addEventListener("click",()=>{let v=i.classList.toggle("marks-off");q.setAttribute("aria-pressed",String(!v))}),f(),Ve={layer:Mn(i),step:g}}function Xo(e,t,r,a){Ve?.layer.close("replaced");let{root:i,body:s,head:l}=$n(`${r[0]}  \xB7  ${r[1]}`,"Compare two");l.querySelector(".fe-dv-view-tools").innerHTML=$e("out",b.zoomOut,"Zoom out both")+$e("fit",b.fit,"Fit both")+$e("in",b.zoomIn,"Zoom in both"),s.classList.add("fe-dv-compare"),s.innerHTML=[e,t].map((y,$)=>`<section class="fe-dv-cmp-pane" data-kind="${y.kind}">
      <div class="fe-dv-cmp-label">${h(r[$])}</div>
      <div class="fe-dv-cmp-scroll">${y.kind==="html"?`<iframe sandbox="allow-scripts" src="${h(y.src)}" title="${h(y.name)}"></iframe>`:`<span class="fe-dv-pic"><img src="${h(y.src)}" alt="${h(y.name)}">${y.marks?$r(y.marks):""}</span>`}</div>
    </section>`).join("");let c=[...s.querySelectorAll(".fe-dv-cmp-scroll")],u=1,x=y=>{u=Math.min(8,Math.max(1,y)),c.forEach($=>$.style.setProperty("--zoom",String(u)))};l.querySelector(".fe-dv-view-tools").addEventListener("click",y=>{let $=y.target.closest("[data-media]")?.dataset.media;$==="in"?x(u*1.5):$==="out"?x(u/1.5):$==="fit"&&x(1)});let k=!1;for(let y of c)y.addEventListener("scroll",()=>{if(k)return;k=!0;let $=y.scrollLeft/Math.max(1,y.scrollWidth-y.clientWidth),q=y.scrollTop/Math.max(1,y.scrollHeight-y.clientHeight);for(let F of c)F!==y&&(F.scrollLeft=$*(F.scrollWidth-F.clientWidth),F.scrollTop=q*(F.scrollHeight-F.clientHeight));requestAnimationFrame(()=>{k=!1})});s.style.setProperty("--mock-tall",`${Io}px`),Ve={layer:Mn(i,a)}}var bn=e=>[...e.querySelectorAll(".fe-md img")].filter(t=>!t.closest(".fe-dv-media, a"));function Sn(e,t){let r=new ResizeObserver(l=>{for(let c of l)c.target.style.setProperty("--scale",String(c.contentRect.width/un))});e.querySelectorAll(".fe-dv-frame").forEach(l=>{l.style.setProperty("--mock-w",`${un}px`),r.observe(l)}),e.querySelectorAll(".fe-dv-media[data-marks]").forEach(l=>{let c=l.querySelector("img"),u=l.querySelector(".fe-dv-marks");c&&u&&Ko(c,u)});for(let l of bn(e))l.classList.add("fe-dv-prose-img"),l.title||="Open large";let a=[],i=()=>{a.splice(0).forEach(l=>l.querySelector('[data-media="compare"]')?.setAttribute("aria-pressed","false"))},s=l=>l.closest("[data-media-label]")?.dataset.mediaLabel||l.dataset.name;e.addEventListener("click",l=>{let c=l.target,u=c.closest("img.fe-dv-prose-img");if(u){l.preventDefault(),l.stopPropagation();let y=bn(e);vn(y.map($=>({src:$.src,name:$.alt||decodeURIComponent($.src.split("/").pop()||""),kind:"img"})),y.indexOf(u),t);return}let x=c.closest(".fe-dv-media");if(!x)return;let k=c.closest("[data-media]")?.dataset.media??(x.dataset.kind==="img"?"zoom":"");if(l.preventDefault(),l.stopPropagation(),!!k){if(k==="marks"){let y=x.classList.toggle("marks-off");x.querySelector('[data-media="marks"]').setAttribute("aria-pressed",String(!y))}else if(k==="zoom")Yo(x);else if(k==="focus"){let y=Vo(x.closest("[data-media-set]")??x);vn(y.map(yr),y.indexOf(x),t,x.closest(".fe-dp-card"))}else if(k==="compare"){let y=a.indexOf(x);if(y>=0){a.splice(y,1),x.querySelector('[data-media="compare"]').setAttribute("aria-pressed","false");return}if(a[0]&&a[0].closest("[data-media-set]")!==x.closest("[data-media-set]")&&i(),a.push(x),x.querySelector('[data-media="compare"]').setAttribute("aria-pressed","true"),a.length===2){let[$,q]=a;Xo(yr($),yr(q),[s($),s(q)],i)}}}},!0)}var ot=(e,t=3)=>`<div class="fe-dv-clamp" style="--lines:${t}"><div class="fe-dv-clamp-in">${e}</div><button type="button" class="btn fe-dv-more" data-size="sm" aria-expanded="false" hidden>${b.chevronDown}More</button></div>`;function Ln(e){let t=a=>{if(a.classList.contains("open"))return;let i=a.querySelector(".fe-dv-clamp-in");i.clientHeight&&(a.querySelector(".fe-dv-more").hidden=i.scrollHeight<=i.clientHeight+1)},r=new ResizeObserver(a=>a.forEach(i=>t(i.target.parentElement)));e.querySelectorAll(".fe-dv-clamp-in").forEach(a=>r.observe(a)),e.addEventListener("click",a=>{let i=a.target.closest(".fe-dv-more");if(!i)return;a.stopPropagation();let l=i.closest(".fe-dv-clamp").classList.toggle("open");i.innerHTML=b.chevronDown+(l?"Less":"More"),i.setAttribute("aria-expanded",String(l))})}var It=(e,t)=>`<div class="fe-dp-md">${Ke(e.replace(/([^\n])\n(?!\n)/g,`$1  
`),t)}</div>`,Qo=e=>/[─│┌┐└┘├┤═║╭╮╰╯]/.test(e)||/\S {3,}\S/.test(e),es=(e,t)=>{let r=Qo(e);return`<div class="fe-dp-preview" data-view="${r?"raw":"md"}">
    <button type="button" class="btn fe-dp-rawbtn" data-size="sm" aria-pressed="${r}" title="Show the text exactly as written, or rendered">${b.fmtCode}Raw</button>
    ${It(e,t)}
    <pre class="fe-dp-pre">${h(e)}</pre>
  </div>`},Lr=(e,t)=>(e??[]).map(r=>wn(t,r)).filter(r=>!!r),zn=(e,t)=>t?`
  <div class="fe-dp-note" hidden>
    <textarea class="tb" data-note="${h(e)}" rows="2" placeholder="A note for Claude about ${h(e)}" aria-label="Note on ${h(e)}"></textarea>${wt}
  </div>
  <div class="fe-dp-notefoot">
    <button type="button" class="btn fe-dp-addnote" data-size="sm" data-note-for="${h(e)}" aria-expanded="false" title="Add a note (n)" aria-label="Note on ${h(e)}">${b.comment}<span>Note</span>${b.chevronDown}</button>
  </div>`:"";function En(e,t,r,a,i=!1){let s=Lr(t.images,a);return`<label class="fe-dp-opt${s.length?" tile":""}${i?" none":""}" data-code="${h(t.code)}" data-media-label="${h(`${t.code} \xB7 ${t.label}`)}" data-media-choice="${h(t.code)}" data-media-name="${h(t.label)}"${t.rec?" data-media-rec":""} title="Answer code ${h(t.code)}">
      <input type="radio" name="dp-${h(e.id)}" value="${h(t.code)}">
      ${s.length?`<span class="fe-dp-tile-img" style="--rest:${Math.min(3,Math.max(1,s.length-1))}">${s.map(l=>Mr(l,!0)).join("")}</span>`:""}
      <span class="fe-dp-opt-row">
        <kbd class="fe-dp-num">${r}</kbd>
        <span class="fe-dp-opt-tx"><span class="fe-dp-opt-lbl">${h(t.label)}</span>${t.why?`<span class="fe-dp-why">${h(t.why)}</span>`:""}</span>
        ${t.rec?'<span class="badge fe-dp-rec" data-size="sm" data-tone="quiet">Recommended</span>':""}
      </span>
    </label>`}var ts=e=>e<=3?e:e===4?2:3;function rs(e,t){if(!e.group)return"";let r=t.groups?.[e.group]?.color;return`<span class="badge fe-dp-dgrp" data-size="sm" data-tone="quiet"${r?` style="--grp:${h(r)}"`:""}>${h(e.group)}</span>`}function as(e,t,r,a){let i=e.options.filter(l=>l.images?.length).length,s=e.none?{code:jt(e),label:e.noneLabel||"None of these"}:null;return`<article class="card fe-dp-card" data-id="${h(e.id)}" data-kind="decision" tabindex="-1">
    <header class="fe-dp-card-head"><span class="badge fe-dp-id" data-tone="quiet">${h(e.id)}</span><h3 class="fe-dp-q">${h(e.question)}</h3>${rs(e,t)}</header>
    ${e.context?ot(It(e.context,r),3):""}
    ${Sr(Lr(e.images,r))}
    <div class="fe-dp-opts${i?" gallery":""}"${i?` style="--cols:${ts(i)}"`:""} role="radiogroup" aria-label="${h(e.question)}" data-media-set>
      ${e.options.map((l,c)=>En(e,l,c+1,r)).join("")}
      ${s?En(e,s,e.options.length+1,r,!0):""}
    </div>
    ${zn(e.id,a)}
  </article>`}function ns(e,t,r){let a=Object.entries(e.slots??{});return`<article class="card fe-dp-card" data-id="${h(e.id)}" data-kind="section" tabindex="-1">
    <header class="fe-dp-card-head">
      <span class="badge fe-dp-id" data-tone="quiet">${h(e.id)}</span>
      <h3 class="fe-dp-q">${h(e.title||e.id)}</h3>
      ${e.prio?`<span class="badge fe-dp-prio" data-prio="${h(e.prio.toLowerCase())}">${h(e.prio)}</span>`:""}
      <label class="fe-dp-agree"><span class="fe-dp-agree-lbl">Agree</span>${dn({title:"Agree with this as drafted (a)",label:`Agree with ${e.id}`,checked:!0,small:!0,cls:"fe-dp-agree-sw"})}</label>
    </header>
    ${e.read?ot(It(e.read,t),4):""}
    ${e.pre?es(e.pre,t):""}
    ${a.length?`<dl class="fe-dp-slots">${a.map(([i,s])=>`<div class="fe-dp-slot" data-slot="${h(i.toLowerCase())}"><dt>${h(i)}</dt><dd>${h(s)}</dd></div>`).join("")}</dl>`:""}
    ${Sr(Lr(e.images,t))}
    ${zn(e.id,r)}
  </article>`}function Tn(e,t,r,a,i){let s=a.groups?.[t];return`<details class="fe-grp fe-dp-grp" data-grp="${h(e)}" open${s?.color?` style="--grp:${h(s.color)}"`:""}>
    <summary class="sect" data-level="group">${Ct}${h(t)}<span class="fe-grp-n">${r.length}</span></summary>
    ${s?.context?`<div class="fe-dp-grp-ctx">${ot(It(s.context,i),2)}</div>`:""}
    <div class="fe-grp-body">${r.join("")}</div>
  </details>`}var Er=e=>e.group||"To review";function Cn(e,t){let r=e.notes!==!1,a=[],i=e.decisions??[];i.length&&a.push(Tn("Decisions","Decisions",i.map(l=>as(l,e,t,r)),e,t));let s=new Map;for(let l of e.sections??[]){let c=Er(l);s.has(c)||s.set(c,[]),s.get(c).push(ns(l,t,r))}for(let[l,c]of s)a.push(Tn("s:"+l,l,c,e,t));return r&&a.push(`<section class="card fe-dp-end" id="fe-dp-end">
    <h3 class="fe-dp-q">Notes for Claude</h3>
    <textarea class="tb" id="fe-dp-endnotes" rows="3" placeholder="Anything else Claude should know" aria-label="Notes for Claude"></textarea>${wt}
  </section>`),a.join("")}var nc=qe("bfb-dp-archived-v1",[],Array.isArray);function yt(e,t=Date.now()/1e3){let r=Math.max(0,t-e);return r<60?"just now":r<3600?`${Math.floor(r/60)} min`:r<86400?`${Math.floor(r/3600)} h`:r<86400*14?`${Math.floor(r/86400)} d`:`${Math.floor(r/(86400*7))} w`}function Hn(e,t,r=t){if(!e.some(i=>i.n))return"";let a=e.filter(i=>i.n).map(i=>`<i data-state="${h(i.state)}" title="${i.n} ${h(i.label)}"></i>`.repeat(i.n)).join("");return`<span class="fe-dv-meter" title="${h(r)}"><span class="fe-dv-bar">${a}</span><span class="fe-dv-meter-n">${h(t)}</span></span>`}var is=4;function An(e,t){let r,a=e.map(i=>{let s=i.group&&i.group!==r?`<li class="fe-dv-outline-grp">${h(i.group)}</li>`:"";r=i.group;let l=i.id.length<=is;return`${s}<li><button type="button" class="row fe-dv-outline-row" data-target="${h(i.id)}" data-state="${h(i.state??"")}" title="${h(l?i.label:`${i.id}: ${i.label}`)}">
      <i></i>${l?`<span class="fe-dv-outline-id">${h(i.id)}</span>`:""}<span class="fe-dv-outline-lbl">${h(i.label)}</span><span class="fe-dv-outline-val">${h(i.value??"")}</span>
    </button></li>`}).join("");return`<nav class="fe-dv-outline" aria-label="${h(t)}"><div class="fe-dv-outline-h">${h(t)}</div><ol>${a}</ol></nav>`}function Pn(e,t,r){let a=e.querySelector(`.fe-dv-outline-row[data-target="${CSS.escape(t)}"]`);a&&(r.state!==void 0&&(a.dataset.state=r.state),r.value!==void 0&&(a.querySelector(".fe-dv-outline-val").textContent=r.value))}function On(e,t,r,a,i=()=>null){e.addEventListener("click",x=>{let k=x.target.closest(".fe-dv-outline-row");k&&a(k.dataset.target)});let s=new Map,l=x=>{let k=x.getBoundingClientRect(),y=t.getBoundingClientRect();return k.bottom>y.top&&k.top<y.bottom},c=()=>{let x=i(),k=x&&l(x)?x:r.find(q=>s.get(q));if(!k)return;e.querySelectorAll(".fe-dv-outline-row.active").forEach(q=>{q.classList.remove("active"),q.removeAttribute("aria-current")});let y=e.querySelector(`.fe-dv-outline-row[data-target="${CSS.escape(k.dataset.id??"")}"]`);if(!y)return;y.classList.add("active"),y.setAttribute("aria-current","location");let $=y.closest("ol");(y.offsetTop<$.scrollTop||y.offsetTop+y.offsetHeight>$.scrollTop+$.clientHeight)&&($.scrollTop=y.offsetTop-$.clientHeight/2)},u=new IntersectionObserver(x=>{x.forEach(k=>s.set(k.target,k.isIntersecting)),c()},{root:t,rootMargin:"0px 0px -55% 0px"});return r.forEach(x=>u.observe(x)),c}var os={requested:"the agent was woken",queued:"the message waits for the agent",undelivered:"the agent was not told","no-origin":"the page names no agent to tell"},ss="Answered, but the agent was not told. It will see it next time it reads its pages.",ls=e=>!e||e.state==="no-target"?"":e.state==="written"?`<span class="fe-dp-sent-ruling" title="${h(`Noted on ${e.target} in the goal record`)}">Ruling noted on ${h(e.target.replace(/^(\w{6})\w{6}/,"$1\u2026"))}</span>`:`<span class="fe-dp-sent-ruling" data-tone="warn" title="${h(e.reason)}">Ruling not noted on ${h(e.target.replace(/^(\w{6})\w{6}/,"$1\u2026"))}</span>`,ds="Not sent. Nothing was written; the picks line is on your clipboard instead.",cs="Not sent. Nothing was written; the answer is on your clipboard to paste to the agent.",ps=new Set(["unavailable","dp_unavailable"]),fs=e=>e?.code??"",Dn=()=>`<span class="fe-dp-bar-end">
  <button type="button" class="btn" data-size="sm" id="fe-dp-panel" aria-pressed="false" aria-controls="fe-dp-answer" title="Preview the answer (p)">${b.eye}Answer</button>
  <button type="button" class="btn" data-variant="outline" data-size="sm" id="fe-dp-copy" title="Copy the answer (c)">${b.copy}<span>Copy</span></button>
  <button type="button" class="btn" data-variant="solid" data-size="sm" id="fe-dp-submit" title="Send to the agent (s or \u2318\u21A9)">${b.send}Submit</button></span>`,Nn=()=>`
  <section class="card fe-dp-answer" id="fe-dp-answer" hidden aria-label="The answer as it will be sent">
    <p class="notice" id="fe-dp-answer-note" hidden></p>
    <pre class="fe-dp-answer-text" id="fe-dp-answer-text"></pre>
  </section>`,jn=()=>'<section class="card fe-dp-sent" id="fe-dp-sent" hidden></section>';function qn(e,t,r,a,i,s){let l=j=>t.querySelector(j),c=l("#fe-dp-answer"),u=l("#fe-dp-answer-text"),x=l("#fe-dp-answer-note"),k=l("#fe-dp-panel"),y=l("#fe-dp-copy"),$=l("#fe-dp-submit"),q=l("#fe-dp-sent"),F=r?"gcc":"outside",f="",g=null,v=0,T=!1,M=Promise.resolve(),S=(j,ae,w="")=>{x.hidden=!j,x.textContent=j,x.title=w,ae?x.dataset.tone=ae:delete x.dataset.tone},z=()=>{let j=Rt(e,i.state());y.querySelector("span").textContent=j.flagged?`Copy (${j.flagged})`:"Copy",$.innerHTML=b.send+(g?"Replace answer":"Submit"),$.disabled=F!=="gcc"||T,$.title=F==="outside"?"This page is not in gcc's registry, so it cannot be sent; Copy gives the picks line":F==="down"?"gcc cannot be reached, so nothing can be sent; Copy gives the picks line":g?"Send a new answer in place of the one already sent (s or \u2318\u21A9)":"Send the answer to the agent that asked (s or \u2318\u21A9)"},V=()=>{let j=++v,ae=i.state(),w=()=>{f=sn(e,ae),u.textContent=f,z()};return r?Te().dp("compose",r,nn(e,ae)).then(E=>{j===v&&(F="gcc",f=E.answer,u.textContent=f,S(""),z())}).catch(E=>{j===v&&(F="down",w(),S("Answer path down: gcc could not compose the answer, so nothing can be sent. Copy the picks line and paste it to the agent.","danger",Ne(E)))}):(w(),S("This page is not in gcc's registry, so it cannot be sent. Copy gives the picks line to paste to the agent."),Promise.resolve())},B=null,Z=()=>{z(),B&&clearTimeout(B),B=setTimeout(()=>{M=V()},150)},D=async()=>{B&&(clearTimeout(B),B=null,M=V()),await M},Y=j=>{c.hidden=!j,k.setAttribute("aria-pressed",String(j))},I=async()=>{if(await D(),!await et(f)){Y(!0),s("Copy was refused; the answer is in the panel to select by hand");return}gt(y),F!=="gcc"&&s("Copied the picks line; gcc did not compose it")},W=(j,ae)=>{if(!g){q.hidden=!0;return}let w=j?.state?os[j.state]??j.state:"whether the agent was told is not recorded",E=ae?ln(e,ae):null;q.hidden=!1,q.dataset.told=j?.state??"unknown",q.innerHTML=`<p class="fe-dp-sent-head"><strong>Answered ${h(yt(g.submitted_at)==="just now"?"just now":`${yt(g.submitted_at)} ago`)}</strong>
        <span class="fe-dp-sent-told" title="${h(g.via?`Sent from the ${g.via}`:"Sent")}">${h(w)}</span>${ls(te)}</p>
      ${E?`<div class="fe-dp-sent-picks">${E.picks.map(H=>`<span class="chip" data-size="sm" ${H.moved?'data-tone="due" data-fill':'data-tone="quiet"'} title="${h(`${H.id}${H.code} \xB7 ${H.moved?"moved off the recommendation":"as recommended"}`)}"><span>${h(H.id)} \xB7 ${h(H.label)}</span></span>`).join("")}</div>
        ${E.lines.length?`<ul class="fe-dp-sent-lines">${E.lines.map(H=>`<li>${h(H)}</li>`).join("")}</ul>`:""}`:""}
      <details class="fe-dp-sent-full"><summary>Full answer as sent</summary><pre>${h(g.answer)}</pre></details>`,z()},te=null,G=async(j=!1)=>{let ae=async H=>{if(!await Te().exists(a+H))return null;try{return JSON.parse(await Te().text(a+H))}catch{return null}};if(g=await ae(".answer.json"),!g||typeof g.answer!="string"){g=null,W(null,null);return}let w=await ae(".notify.json");te=await ae(".ruling.json");let E=null;if(r)try{E=on(e,await Te().dp("parse",r,{answer:g.answer}))}catch{E=null}E&&(j||i.editedAt()<g.submitted_at*1e3)&&i.replace(E),W(w,E),Z()},re=async()=>{if(T)return;if(await D(),F!=="gcc"||!r){let ae=await et(f);Y(!0),s(ae?ds:"Not sent. Nothing was written; copy the picks line from the panel.");return}let j=!!g;if(!(j&&!await zt("Replace the answer you already sent? The agent is told again.","Replace"))){T=!0,z();try{let w=(await Te().dp("submit",r,{answer:f,replace:j}))?.notify?.state;s(w==="requested"?"Sent. The agent was woken.":w==="queued"?"Sent. The agent is idle; the message waits for it.":ss),document.dispatchEvent(new CustomEvent("bfb-dp-answered",{detail:r})),await G(!0)}catch(ae){let w=fs(ae);if(w==="dp_conflict")s("Answered somewhere else already. Use Replace answer to send yours instead."),await G();else if(ps.has(w)){let E=await et(f);Y(!0),S("Not sent: gcc's page server is not answering, so nothing was written. Paste this answer to the agent, or Submit again once the server is back.","danger",Ne(ae)),s(E?cs:"Not sent. Nothing was written; copy the answer from the panel.")}else Y(!0),S(`Not sent: ${Ne(ae)}`,"danger",String(w||"")),s(`Not sent: ${Ne(ae)}`)}finally{T=!1,z()}}};return k.addEventListener("click",()=>Y(c.hidden)),y.addEventListener("click",()=>void I()),$.addEventListener("click",()=>void re()),z(),M=V(),G(),{changed:Z,togglePanel:()=>Y(c.hidden),copy:I,submit:re}}var Tr=e=>`${e} ${e===1?"item":"items"}`;function gs(e){let t;try{t=JSON.parse(e)}catch{return null}if(!t||typeof t!="object")return null;let r=t;return Array.isArray(r.decisions)||Array.isArray(r.sections)?r:null}function hs(e,t=Date.now()){if(!e)return[];let a=[["Project",e.project,""],["Session",e.session,""],["Goal",e.goal,"goal "],["Row",e.goal&&e.row?String(e.row).replace(/^#/,""):void 0,"#"],["Milestone",e.milestone,""],["Card",e.board?void 0:e.card,"card "]].filter(i=>!!i[1]).map(([i,s,l])=>({label:i,value:l+s,copy:s}));if(e.created){let i=Date.parse(e.created);if(Number.isNaN(i))a.push({label:"Asked",value:`asked ${e.created}`,copy:e.created});else{let s=yt(i/1e3,t/1e3);a.push({label:"Asked",value:s==="just now"?"asked just now":`asked ${s} ago`,copy:e.created,title:`Asked ${ct(i)}`,copyName:"the exact time"})}}return a}function ms(e){let t=Te().server;if(!e?.board||t===null)return"";let r=`${t}/b/${encodeURIComponent(e.board)}${e.card?`?card=${encodeURIComponent(e.card)}`:""}`;return`<a class="chip fe-dp-olink" data-size="sm" data-fill href="${h(r)}" target="_blank" rel="noopener" title="${e.card?"The card this page rules on":"The board this page belongs to"}">${ft.column}<span>${h(e.card||e.board)}</span></a>`}function us(e,t){let r=e.decisions?.length??0,a=e.sections?.length??0,i=[r?`${r} decision${r===1?"":"s"}`:"",a?`${a} to review`:""].filter(Boolean).join(", "),s=e.origin?.topic;return`<header class="fe-dp-head">
      <div class="fe-dp-titlebar">
        <h1 class="fe-dp-title">${h(e.title||"Decisions")}</h1>
        <button type="button" id="fe-dp-files" class="btn" data-variant="outline" data-size="sm" data-tone="accent" data-docview-files title="Show the files in this folder">${b.list}Files</button>
      </div>
      ${s?`<p class="fe-dp-topicline"><span class="fe-dp-topic" title="Topic">${h(s)}</span></p>`:""}
      <p class="fe-dp-origin">${ms(e.origin)}${hs(e.origin).map(l=>`<button type="button" class="fe-dp-fact" data-fact="${h(l.label.toLowerCase())}" data-copy="${h(l.copy)}"${l.copyName?` data-copy-name="${h(l.copyName)}"`:""} title="${h(`${l.title??l.label}. Click to copy ${l.copyName??l.copy}`)}">${h(l.value)}</button>`).join("")}<span class="fe-dp-count">${h(i)}</span></p>
      ${e.intro?`<div class="fe-dp-intro">${ot(Ke(e.intro,t),2)}</div>`:""}
    </header>
    ${jn()}
    <div class="fe-dp-bar" id="fe-dp-bar">
      <span id="fe-dp-meter"></span>
      <span class="fe-dp-progress" id="fe-dp-progress" aria-live="polite"></span>
      ${e.notes!==!1?`<button type="button" class="btn" data-size="sm" id="fe-dp-notes" aria-pressed="false" title="Show a note field on every card (m)">${b.notes}Notes</button>`:""}
      <button type="button" class="btn" data-size="sm" id="fe-dp-marks" aria-pressed="true" title="Show or hide the marks on every picture" hidden>${b.tag}Marks</button>
      <button type="button" class="btn" data-size="sm" id="fe-dp-flagged" aria-pressed="false" title="Only cards you changed or noted (f)">${b.pin}Flagged only</button>
      <button type="button" class="btn" data-size="sm" id="fe-dp-reset" title="Put every answer back as drafted">${b.reset}Reset</button>
      <span class="fe-dp-bar-gap"></span>${Dn()}
    </div>
    ${Nn()}`}function vs(e){return[...(e.decisions??[]).map(t=>({id:t.id,label:t.question,group:"Decisions"})),...(e.sections??[]).map(t=>({id:t.id,label:t.title||t.id,group:Er(t)}))]}var zr={id:"decision-page",on:"folder",claims:(e,t)=>t.includes("config.json"),async mount({root:e,base:t,path:r,toast:a,slug:i}){let s=null;try{s=gs(await Te().text(t+"config.json"))}catch{s=null}if(!s)return!1;let l=i??r.match(/\/decision-pages\/([^/]+)\/$/)?.[1];l&&Te().dp("seen",l).catch(()=>{}),e.innerHTML=`<div class="fe-dp-layout">
        <div class="fe-dp-col">${us(s,t)}<div id="fe-dp-body">${Cn(s,t)}</div></div>
        <aside class="fe-dp-side">${An(vs(s),"On this page")}</aside>
      </div>`,s.accent&&e.style.setProperty("--ac",s.accent),bs(s,e,l,t,a),Sn(e,a),Ln(e),e.querySelector(".fe-dp-origin")?.addEventListener("click",u=>{let x=u.target.closest(".fe-dp-fact");x&&wa(x,x.dataset.copy).then(k=>a(k?`Copied ${x.dataset.copyName??x.dataset.copy}`:"Copy failed"))});let c=e.querySelector("#fe-dp-marks");if(e.querySelector(".fe-dv-media[data-marks]")){let u=vt("bfb-dp-marks-off",!1),x=k=>{kn(e,k),c.setAttribute("aria-pressed",String(k)),u.set(!k)};c.hidden=!1,c.addEventListener("click",()=>x(e.classList.contains("marks-off"))),x(!u.get())}return!0}};function bs(e,t,r,a,i){let s=an(e),l=qe(s,null,w=>w===null||typeof w=="object"),c=qe(s.replace("bfb-dp-answers:","bfb-dp-edited:"),0,w=>typeof w=="number"),u=qe(s.replace("bfb-dp-answers:","bfb-dp-folded:"),[],Array.isArray),x=vt("bfb-dp-notes-on",!1),k=e.notes!==!1,y=br(e,l.get()),$=t.querySelector(".fe-dv-outline"),q=()=>[...t.querySelectorAll(".fe-dp-card")],F=w=>q().find(E=>E.dataset.id===w),f=(w,E)=>{let H=w.querySelector(".fe-dp-note"),J=w.querySelector(".fe-dp-addnote");!H||!J||(H.hidden=!E,J.setAttribute("aria-expanded",String(E)))},g=w=>{let E=w.dataset.id,H=qt(e,y,E);H?w.dataset.flag=H:delete w.dataset.flag;let J=w.querySelector("textarea[data-note]");J&&w.classList.toggle("has-note",!!J.value.trim());let ce=w.dataset.kind==="decision"?y.picks[E]??"":y.agree[E]===!1?"no":"";Pn($,E,{state:H??"drafted",value:ce})},v=()=>{let w=Rt(e,y),E=q().map(J=>J.dataset.id),H=J=>E.filter(ce=>qt(e,y,ce)===J).length;t.querySelector("#fe-dp-meter").innerHTML=Hn([{state:"changed",n:H("changed"),label:"changed"},{state:"noted",n:H("noted"),label:"noted"},{state:"drafted",n:H(null),label:"as drafted"}],"",Tr(w.items)),t.querySelector("#fe-dp-progress").textContent=w.asDrafted?`${Tr(w.items)} \xB7 all as drafted`:`${Tr(w.items)} \xB7 ${w.flagged} flagged`},T=()=>{for(let E of q()){let H=E.dataset.id;if(E.dataset.kind==="decision")for(let xe of E.querySelectorAll('input[type="radio"]'))xe.checked=xe.value===y.picks[H];let J=E.querySelector(".fe-dp-agree-sw");J&&(J.checked=y.agree[H]!==!1,E.classList.toggle("disagree",!J.checked));let ce=E.querySelector("textarea[data-note]");ce&&(ce.value=y.notes[H]??"",f(E,x.get()||!!ce.value.trim())),g(E)}let w=t.querySelector("#fe-dp-endnotes");w&&(w.value=y.endNotes),t.querySelector("#fe-dp-notes")?.setAttribute("aria-pressed",String(x.get())),v(),S?.changed()},M=()=>{l.set(y),c.set(Date.now()),v(),S?.changed()},S=null,z=new Set(u.get());for(let w of t.querySelectorAll(".fe-dp-grp"))z.has(w.dataset.grp)&&(w.open=!1),w.addEventListener("toggle",()=>{w.open?z.delete(w.dataset.grp):z.add(w.dataset.grp),u.set([...z])});t.addEventListener("change",w=>{let E=w.target,H=E.closest(".fe-dp-card");if(H){if(E.type==="radio")y.picks[H.dataset.id]=E.value;else if(E.classList.contains("fe-dp-agree-sw"))y.agree[H.dataset.id]=E.checked,H.classList.toggle("disagree",!E.checked);else return;D(H,!1),g(H),M()}}),t.addEventListener("input",w=>{let E=w.target;if(E.id==="fe-dp-endnotes"){y.endNotes=E.value,M();return}let H=E.closest(".fe-dp-card");!H||!E.dataset.note||(y.notes[E.dataset.note]=E.value,g(H),M())}),t.addEventListener("click",w=>{let E=w.target,H=E.closest(".fe-dp-addnote"),J=E.closest(".fe-dp-card");if(H&&J){I(J);return}let ce=E.closest(".fe-dp-rawbtn");if(ce){let xe=ce.closest(".fe-dp-preview");xe.dataset.view=xe.dataset.view==="raw"?"md":"raw",ce.setAttribute("aria-pressed",String(xe.dataset.view==="raw"))}J&&!E.closest("input, textarea, a, button, label")?D(J,!1):J&&Z(J)});let V=null,B=()=>{},Z=w=>{V!==w&&(V?.classList.remove("current"),V=w,w.classList.add("current"),B())},D=(w,E=!0)=>{Z(w),w.focus({preventScroll:!0}),E&&w.scrollIntoView({block:"center",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})},Y=w=>{k&&(f(w,!0),Z(w),w.querySelector("textarea[data-note]")?.focus())},I=w=>{let E=w.querySelector(".fe-dp-note");E&&!E.hidden?f(w,!1):Y(w)};B=On($,t,q(),w=>{let E=F(w);if(!E)return;let H=E.closest("details");H&&!H.open&&(H.open=!0),D(E)},()=>V);let W=()=>q().filter(w=>w.offsetParent!==null),te=w=>{let E=W();if(!E.length)return;let H=V?E.indexOf(V):-1;D(E[Math.max(0,Math.min(E.length-1,H<0?w>0?0:E.length-1:H+w))])},G=w=>{t.classList.toggle("flagged-only",w),t.querySelector("#fe-dp-flagged").setAttribute("aria-pressed",String(w))},re=w=>{if(k){x.set(w);for(let E of q())f(E,w||!!E.querySelector("textarea[data-note]")?.value.trim());t.querySelector("#fe-dp-notes")?.setAttribute("aria-pressed",String(w))}};t.querySelector("#fe-dp-notes")?.addEventListener("click",()=>re(!x.get())),t.querySelector("#fe-dp-flagged").addEventListener("click",()=>G(!t.classList.contains("flagged-only"))),t.querySelector("#fe-dp-reset").addEventListener("click",async()=>{await zt("Put every answer back as drafted? Your picks and notes on this page are cleared.","Clear my answers")&&(y=xt(e),l.set(null),c.set(Date.now()),T())}),S=qn(e,t,r,a,{state:()=>y,replace:w=>{y=w,l.set(y),T()},editedAt:()=>c.get()},i);let j=()=>!t.hidden;fe("dp-next",()=>te(1),j),fe("dp-prev",()=>te(-1),j),fe("dp-first",()=>{let w=W();w[0]&&D(w[0])},j),fe("dp-last",()=>{let w=W();w.length&&D(w[w.length-1])},j),fe("dp-pick",w=>{let E=Number(w?.slice(-1)),H=V?.dataset.kind==="decision"?V.querySelectorAll('input[type="radio"]')[E-1]:void 0;H&&!H.checked&&(H.checked=!0,H.dispatchEvent(new Event("change",{bubbles:!0})))},()=>j()&&V?.dataset.kind==="decision"),fe("dp-agree",()=>{let w=V?.querySelector(".fe-dp-agree-sw");w&&(w.checked=!w.checked,w.dispatchEvent(new Event("change",{bubbles:!0})))},()=>j()&&V?.dataset.kind==="section"),fe("dp-note",()=>V&&Y(V),()=>j()&&k&&!!V),fe("dp-notes-all",()=>re(!x.get()),()=>j()&&k),fe("dp-end-notes",()=>{let w=t.querySelector("#fe-dp-endnotes");w?.scrollIntoView({block:"center"}),w?.focus()},()=>j()&&k),fe("dp-flagged",()=>G(!t.classList.contains("flagged-only")),j),fe("dp-theme",()=>Ie("theme"),j),fe("dp-panel",()=>S?.togglePanel(),j),fe("dp-copy",()=>void S?.copy(),j),fe("dp-submit",()=>void S?.submit(),j);let ae=()=>!!document.activeElement?.closest("#fe-dp textarea");fe("dp-esc",()=>{if(yn(t))return;let w=document.activeElement?.closest(".fe-dp-card");document.activeElement?.blur(),w&&D(w,!1)},()=>j()&&(ae()||!!t.querySelector(".zoomed"))),T()}function Rn(e){let t;return(r,a=2400,i)=>{if(e.textContent=r,i){let s=document.createElement("button");s.className="fe-toast-act",s.textContent=i.label,s.title=i.label,s.addEventListener("click",()=>{i.run(),e.classList.remove("show")}),e.append(" \xB7 ",s),a=Math.max(a,6e3)}e.classList.toggle("act",!!i),Tt(e),e.classList.add("show"),clearTimeout(t),t=setTimeout(()=>e.classList.remove("show"),a)}}var xs=fr(qa,["dark","light","system"],"dark");var ws=()=>matchMedia("(prefers-color-scheme: dark)").matches;function In(e){return e==="system"?ws()?"dark":"light":e}function Cr(e,t,r=!0){e.dataset.mode=t,e.dataset.theme=In(t),r&&xs.set(t)}function _n(e){matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{e.dataset.mode==="system"&&(e.dataset.theme=In("system"))})}var Rc=je("bfb-app-icon","classic");var Hr="-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif",de=(e,t,r,a=Hr)=>({id:e,name:t,stack:`${r},${a}`}),Ic=[{id:"system",name:"System",stack:Hr},de("inter","Inter","Inter"),de("manrope","Manrope","Manrope"),de("open-sans","Open Sans","'Open Sans'"),de("avenir","Avenir Next","'Avenir Next',Avenir"),de("helvetica","Helvetica Neue","'Helvetica Neue',Helvetica"),de("rounded","SF Rounded","'SF Pro Rounded'"),de("seravek","Seravek","Seravek"),de("charter","Charter","Charter","Georgia,serif"),de("iowan","Iowan Old Style","'Iowan Old Style'","Georgia,serif")],_c=[{id:"system",name:"System",stack:Hr},de("inter","Inter","Inter"),de("montserrat","Montserrat","Montserrat"),de("avenir","Avenir Next","'Avenir Next',Avenir"),de("futura","Futura","Futura"),de("rounded","SF Rounded","'SF Pro Rounded'"),de("gill","Gill Sans","'Gill Sans'"),de("editorial","Editorial","'PP Editorial Old'","Georgia,serif"),de("charter","Charter","Charter","Georgia,serif"),de("baskerville","Baskerville","Baskerville","Georgia,serif")],kt="Menlo,Consolas,monospace",Fc=[{id:"system",name:"System mono",stack:`'SF Mono',${kt}`},de("jetbrains","JetBrains Mono","'JetBrains Mono'",kt),de("fira","Fira Code","'Fira Code'",kt),de("source","Source Code Pro","'Source Code Pro'",kt),de("google","Google Sans Code","'Google Sans Code'",kt)],Bc={text:je("bfb-font-text","system"),head:je("bfb-font-head","system"),code:je("bfb-font-code","system")};function Fn(e,t){e.dataset.docview=t}var ys=pt('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>'),ks=()=>ze.filter(e=>e.group==="Decision page"||e.id==="keys"),$s=`html,body{margin:0;height:100%;background:var(--bg)}#fe.fe-dp-web{position:fixed;inset:0;display:flex}
.fe-dp-web #fe-main{flex:1;min-width:0}
.fe-dp-web [data-docview-files],.fe-dp-web [data-img="open"],.fe-dp-web [data-img="copy"]{display:none}
.fe-dp-web .fe-dp-titlebar .fe-dp-title{flex:1}
.fe-dp-web-keys{min-width:300px;padding:var(--sp-4) var(--sp-5);font-size:var(--fs-sm)}
.fe-dp-web-keys-h{margin:0 0 var(--sp-3);font-weight:600;color:var(--tx)}
.fe-dp-web-key{display:flex;justify-content:space-between;gap:var(--sp-6);padding:var(--sp-1) 0;color:var(--mt)}
.fe-dp-web-key kbd{font-family:var(--mono);font-size:var(--fs-xs);padding:0 var(--sp-2);border:1px solid var(--bd);border-radius:var(--r-xs);color:var(--tx)}
.fe-dp-web-fail{max-width:640px;margin:15vh auto;padding:0 var(--sp-6);color:var(--mt)}`,Ms=e=>/^\/dp\/([a-z0-9][a-z0-9._-]{0,80})\/?$/.exec(e)?.[1]??null,Ss=e=>e===409?"dp_conflict":"dp_failed";async function _t(e,t){let r;try{r=await fetch(e,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)})}catch{throw new Ee("dp_unavailable","gcc's page server is not answering; nothing was written")}let a=await r.json().catch(()=>({}));if(!r.ok)throw new Ee(Ss(r.status),typeof a.error=="string"?a.error:`the server answered ${r.status}`);return a}async function Ls(e){for(let t=0;t<60;t++){try{let r=await fetch(".notify.json",{cache:"no-store"});if(r.ok){let a=await r.json();if(a.at&&Date.parse(a.at)>=e)return a}}catch{}await new Promise(r=>setTimeout(r,200))}return null}async function Es(e,t,r){let a=encodeURIComponent(t),i=r??{};if(e==="compose")return{answer:(await _t(`/api/dp-compose/${a}`,{state:r??null})).answer};if(e==="parse")return(await _t(`/api/dp-parse/${a}`,{answer:i.answer??""})).state;if(e==="seen")return _t(`/api/dp-seen/${a}`,{});let s=Date.now()-1e3;return{...await _t(`/api/dp-submit/${a}`,{answer:i.answer??"",replace:i.replace===!0,via:"page"}),notify:await Ls(s)}}async function Bn(){document.head.insertAdjacentHTML("beforeend",'<meta name="viewport" content="width=device-width,initial-scale=1">');let e=document.createElement("style");e.textContent=ta+ra+$s,document.head.appendChild(e),document.body.innerHTML='<div id="fe" class="fe-dp-page fe-dp-web"><main id="fe-main"><div id="fe-dp"></div></main><div id="fe-toast"></div></div>';let t=document.getElementById("fe"),r=document.getElementById("fe-dp"),a=je("kanban-theme");Cr(t,(()=>{let g=a.get();return g==="dark"||g==="light"?g:null})()??"system",!1),_n(t);let s=Rn(document.getElementById("fe-toast")),l=g=>{r.innerHTML=`<p class="fe-dp-web-fail">${h(g)}</p>`},c=Ms(location.pathname);if(!c){l("This address is not a decision page. Pages live at /dp/<name>/.");return}Va({text:g=>fetch(g,{cache:"no-store"}).then(v=>{if(!v.ok)throw new Error(`${v.status}`);return v.text()}),exists:g=>fetch(g,{cache:"no-store"}).then(v=>v.ok,()=>!1),dp:Es,server:["127.0.0.1","localhost","[::1]"].includes(location.hostname)?"":null}),tn(()=>{let g=document.activeElement;return{scopes:new Set(["any","decision"]),typing:!!g&&(g.tagName==="TEXTAREA"||g.tagName==="INPUT"&&g.type==="text"||g.isContentEditable),blocked:!1}}),rn(),fe("theme",()=>{let g=t.dataset.theme==="dark"?"light":"dark";Cr(t,g),a.set(g)});let u=new URL(".",location.href).href;if(!await Promise.resolve(zr.mount({root:r,base:u,path:location.pathname,toast:g=>s(g),slug:c})).catch(()=>!1)){l("This page could not be drawn: its config.json is missing or is not a decision page.");return}Fn(r,zr.id),document.title=r.querySelector(".fe-dp-title")?.textContent||"Decision page";let k=document.createElement("button");k.type="button",k.id="fe-dp-web-theme",k.className="btn",Object.assign(k.dataset,{size:"sm",icon:""});let y=()=>{let g=t.dataset.theme==="dark";k.innerHTML=g?b.appearance:ys,k.title=k.ariaLabel=`Switch to ${g?"light":"dark"} (t)`};k.addEventListener("click",()=>{Ie("theme"),y()}),new MutationObserver(y).observe(t,{attributes:!0,attributeFilter:["data-theme"]}),y();let $=document.createElement("a");$.id="fe-dp-web-all",$.className="btn",$.href="/dp/",Object.assign($.dataset,{size:"sm"}),$.title="Every decision page, waiting ones first",$.innerHTML=`${b.opinion}All decisions`;let q=document.createElement("button");q.type="button",q.id="fe-dp-web-help",q.className="btn",Object.assign(q.dataset,{size:"sm",icon:""}),q.textContent="?",q.title=q.ariaLabel="Keys on this page (?)";let F=null,f=()=>{if(F?.open){F.close();return}let g=document.createElement("div");g.className="fe-ctx fe-dp-web-keys",g.innerHTML=`<p class="fe-dp-web-keys-h">Keys on this page</p>${ks().map(v=>`<div class="fe-dp-web-key"><span>${v.keys.map(T=>`<kbd>${h(T)}</kbd>`).join(" ")}</span><span>${h(v.title)}</span></div>`).join("")}`,document.body.appendChild(g),F=Le(g,{kind:"popover",anchor:q,place:"below",align:"end",label:"Keys on this page",onClose:()=>g.remove()})};q.addEventListener("click",f),fe("keys",f),r.querySelector(".fe-dp-titlebar")?.append($,q,k)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>void Bn()):Bn();})();
