// Settings and Help as a window, the theme pickers, the narrowest layout.
// One part of the stylesheet; styles.ts joins the parts in order, and order decides which rule wins.

export const SETTINGS_CSS = `/* Review fixes: Settings follows the page order (panel a step below, cards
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
`;
