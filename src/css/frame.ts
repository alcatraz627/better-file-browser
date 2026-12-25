// The frame, rows and the component scales, note rows, menus and Contents.
// One part of the stylesheet; styles.ts joins the parts in order, and order decides which rule wins.
import { EASE, FAST, BASE, SLOW, ARRIVE, FLASH } from '../motion-scale';

export const FRAME_CSS = `/* The frame (design-system.md): the sidebar lies on the ground, and the work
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
:root{--bg:oklch(0.172 0.016 255);--s1:oklch(0.2 0.016 255);--s2:oklch(0.268 0.016 255);--s3:oklch(0.34 0.016 255);--bd:oklch(0.325 0.016 255);--bd2:oklch(0.42 0.016 255);--tx:oklch(0.945 0.008 255);--mt:oklch(0.785 0.014 255);--dm:oklch(0.69 0.014 255);--ac:oklch(.80 .095 262);--tx-on-ac:oklch(0.19 0.016 255);--dir:oklch(.80 .060 250);--hover:color-mix(in srgb,var(--tx) 6%,transparent);--on:color-mix(in srgb,var(--ac) 18%,transparent);--card:color-mix(in srgb,var(--s1),var(--s2) 62%);--t-fast:${FAST}ms;--t-base:${BASE}ms;--t-slow:${SLOW}ms;--ease:${EASE};--mono:'SF Mono',Menlo,Consolas,monospace;--font-text:-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;--font-head:var(--font-text);--nc-red:oklch(.74 .12 22);--nc-orange:oklch(.78 .105 52);--nc-yellow:oklch(.84 .105 95);--nc-green:oklch(.78 .10 150);--nc-teal:oklch(.78 .085 188);--nc-blue:oklch(.77 .095 252);--nc-purple:oklch(.77 .095 300);--nc-pink:oklch(.78 .10 352);--fs-xs:calc(10.5px * var(--ui-text-scale,1));--fs-sm:calc(11.5px * var(--ui-text-scale,1));--fs-md:calc(12.5px * var(--ui-text-scale,1));--fs-lg:calc(13px * var(--ui-text-scale,1));--fs-xl:calc(15.5px * var(--ui-text-scale,1));--row-h:32px;--row-r:8px;--row-px:10px;--row-gap:var(--sp-4);--row-ic:16px;--row-fs:var(--fs-lg);--pop-r:14px;--pop-pad:6px;--pop-bd:transparent;--pop-blur:blur(16px) saturate(1.2)}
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
  --t-arrive:${ARRIVE}ms;--t-flash:${FLASH}ms;--t-pulse:1.6s;--t-off:1ms;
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
`;
