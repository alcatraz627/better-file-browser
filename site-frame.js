"use strict";(()=>{var X="bfb-kv-migrated",Kr="bfb-strip-v2:",$=new Map,K=new Map,P=new Map,I=null,ue=[];function me(e){ue.push(e),!I&&typeof window<"u"&&window.addEventListener("storage",t=>{t.key&&Q(t.key)&&e(t.key)})}var Q=e=>e.startsWith("bfb-")&&!e.startsWith(Kr)&&e!==X;function Wr(){try{return typeof chrome<"u"&&chrome.storage?.local||null}catch{return null}}function Br(){let e=[];try{for(let t=0;t<localStorage.length;t++){let r=localStorage.key(t);r&&Q(r)&&e.push(r)}}catch{}return e}async function Ye(){let e=Wr();if(!e)return;let t;try{t=await e.get(null)}catch{return}I=e,$.clear();for(let[r,n]of Object.entries(t))Q(r)&&typeof n=="string"&&$.set(r,n);if(!t[X]){let r={[X]:"1"};for(let n of Br()){if($.has(n))continue;let a=localStorage.getItem(n);a!==null&&($.set(n,a),r[n]=a)}try{await e.set(r)}catch{for(let[n,a]of Object.entries(r))P.set(n,a)}}chrome.storage.onChanged.addListener((r,n)=>{if(n==="local")for(let[a,o]of Object.entries(r)){if(!Q(a))continue;P.delete(a);let i=K.get(a),f=i?.indexOf(o.newValue)??-1;if(i&&f>=0){i.splice(0,f+1),i.length||(K.delete(a),$.get(a)!==o.newValue&&($.set(a,o.newValue),ue.forEach(c=>c(a))));continue}typeof o.newValue=="string"?$.set(a,o.newValue):$.delete(a),ue.forEach(c=>c(a))}})}function R(e){if(!I)try{return localStorage.getItem(e)}catch{return null}return $.get(e)??null}function ve(e,t){if(!I){try{localStorage.setItem(e,t)}catch{}return}$.get(e)===t&&!P.has(e)||($.set(e,t),P.delete(e),Ur(),Ge(e,t))}function Ge(e,t){K.set(e,[...K.get(e)??[],t]);let r=()=>{K.delete(e),($.get(e)===t||e===X)&&P.set(e,t)};try{qe(I.set({[e]:t}).catch(r))}catch{r()}}function Vr(e){let t=()=>{$.has(e)||P.set(e,null)};try{qe(I.remove(e).catch(t))}catch{t()}}function Ur(){let e=[...P];P.clear();for(let[t,r]of e)r===null?Vr(t):Ge(t,r)}var Ue=new Set;function qe(e){Ue.add(e),e.finally(()=>Ue.delete(e))}var Je=`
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
`;var Xe=`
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
`;var Qe=`
.fe-srch-file{display:flex;align-items:flex-start;min-height:var(--ctl-md)}
.fe-srch-file>svg{flex:none}
.fe-srch-tx{display:flex;flex-direction:column;min-width:0;flex:1;line-height:1.35}
.fe-srch-file .fe-sl{white-space:normal;overflow-wrap:anywhere;font-weight:550}
.fe-srch-dir{font-size:var(--fs-sm);color:var(--dm);overflow-wrap:anywhere}
.fe-srch-snip{font:var(--fs-sm)/1.45 var(--mono);color:var(--mt);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
#fe-srch mark,.fe-srch-ctx mark,.fe-pf-list mark{background:color-mix(in oklab,var(--nc-yellow) 34%,transparent);color:var(--tx);border-radius:var(--r-xs)}
`;var Z="cubic-bezier(.22,1,.36,1)";var et=`/* The frame (design-system.md): the sidebar lies on the ground, and the work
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
:root{--bg:oklch(0.172 0.016 255);--s1:oklch(0.2 0.016 255);--s2:oklch(0.268 0.016 255);--s3:oklch(0.34 0.016 255);--bd:oklch(0.325 0.016 255);--bd2:oklch(0.42 0.016 255);--tx:oklch(0.945 0.008 255);--mt:oklch(0.785 0.014 255);--dm:oklch(0.69 0.014 255);--ac:oklch(.80 .095 262);--tx-on-ac:oklch(0.19 0.016 255);--dir:oklch(.80 .060 250);--hover:color-mix(in srgb,var(--tx) 6%,transparent);--on:color-mix(in srgb,var(--ac) 18%,transparent);--card:color-mix(in srgb,var(--s1),var(--s2) 62%);--t-fast:${140}ms;--t-base:${240}ms;--t-slow:${360}ms;--ease:${Z};--mono:'SF Mono',Menlo,Consolas,monospace;--font-text:-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;--font-head:var(--font-text);--nc-red:oklch(.74 .12 22);--nc-orange:oklch(.78 .105 52);--nc-yellow:oklch(.84 .105 95);--nc-green:oklch(.78 .10 150);--nc-teal:oklch(.78 .085 188);--nc-blue:oklch(.77 .095 252);--nc-purple:oklch(.77 .095 300);--nc-pink:oklch(.78 .10 352);--fs-xs:calc(10.5px * var(--ui-text-scale,1));--fs-sm:calc(11.5px * var(--ui-text-scale,1));--fs-md:calc(12.5px * var(--ui-text-scale,1));--fs-lg:calc(13px * var(--ui-text-scale,1));--fs-xl:calc(15.5px * var(--ui-text-scale,1));--row-h:32px;--row-r:8px;--row-px:10px;--row-gap:var(--sp-4);--row-ic:16px;--row-fs:var(--fs-lg);--pop-r:14px;--pop-pad:6px;--pop-bd:transparent;--pop-blur:blur(16px) saturate(1.2)}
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
`;var tt=`/* The label for anything with a title (tooltip.ts); same surface as the row card #fe-tip. */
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
`;var rt=`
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
`;var nt=`/* Button, the one button part (docs/system/button.md). Class btn.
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

`;var at=`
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
`;function v(e){return String(e).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}var ot="file://";var Gr=e=>e.startsWith(ot+"/");function it(e){return ot+e.split("/").map(encodeURIComponent).join("/")}var qr=new Set(["docx","xlsx","pptx","docm","xlsm","odt","ods","odp","pages","numbers","key"]),Jr=new Set([...qr,"xls","doc","ppt","rtf"]),Xr=new Set([...Jr,"zip","jar","war","apk","aab","ipa","crx","xpi","whl","vsix","nupkg","epub","tar","tgz","tbz","txz","gz","bz2","xz","pkg","xar","7z","rar","iso","deb","rpm","cpio"]),st=new Set(["md","mdx","markdown"]);var Qr=new Set(["yaml","yml","sql","csv","tsv","xml",...Xr]);function ye(e){if(!/^[a-z]+:/i.test(e)&&typeof location<"u")try{e=new URL(e,location.href).href}catch{}if(!Gr(e))return e;let t=e.match(/^([^?#]*\/)([^/?#]+)$/);return!t||!t[2].includes(".")?e:Qr.has(t[2].split(".").pop().toLowerCase())?`${t[1]}#view=${t[2].replace(/&/g,"%26")}`:e}var vo=new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",hour12:!1});var bo=new Intl.DateTimeFormat("en-US",{weekday:"short"}),xo=new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric"});var yo={short:new Intl.DateTimeFormat("en-US",{month:"short",day:"numeric",year:"numeric"}),full:new Intl.DateTimeFormat("en-US",{month:"long",day:"numeric",year:"numeric"})};async function B(e){try{return await navigator.clipboard.writeText(e),!0}catch{return Zr(e)}}function Zr(e){let t=document.activeElement,r=document.createElement("textarea");r.value=e,r.style.cssText="position:fixed;top:0;left:0;opacity:0",(document.querySelector("dialog:modal")??document.body).append(r);try{return r.select(),document.execCommand("copy")}catch{return!1}finally{r.remove(),t?.focus?.({preventScroll:!0})}}var we=["red","orange","yellow","green","teal","blue","purple","pink"];var ee={red:"#e5484d",orange:"#e2701c",yellow:"#c99a06",green:"#2f9e5b",teal:"#12938c",blue:"#3b78e7",purple:"#8457d8",pink:"#d6479a"},lt={"#ff6b6b":"red","#f05133":"red","#f85149":"red","#f783ac":"pink","#f778ba":"pink","#da77f2":"pink","#d97757":"orange","#ffa94d":"orange","#f0883e":"orange","#a1887f":"orange","#e8b923":"yellow","#d29922":"yellow","#94d82d":"green","#40c057":"green","#3fb950":"green","#38d9a9":"teal","#3bc9db":"teal","#39c5cf":"teal","#4dabf7":"blue","#4a9eff":"blue","#58a6ff":"blue","#748ffc":"purple","#b197fc":"purple","#a371f7":"purple"};for(let[e,t]of Object.entries(ee))lt[t]=e;var dt=e=>we.includes(e),ke=e=>e?dt(e)?e:lt[e.toLowerCase()]??null:null,ct=e=>dt(e)?`var(--nc-${e})`:e;var en=["blue","green","yellow","pink","purple","orange","teal","red"].map(e=>ee[e]);function pt(e,t){let r=(e??"").trim();if(r.startsWith("file://"))try{r=decodeURIComponent(new URL(r).pathname)}catch{return""}return t&&(r==="~"||r.startsWith("~/"))&&(r=t.replace(/\/+$/,"")+r.slice(1)),r.replace(/\/+$/,"")}var Se=[["aurora","Aurora","95% 110% at 4% -12%","90% 115% at 98% -6%","120% 90% at 46% 118%"],["horizon","Horizon","95% 80% at 8% 114%","95% 80% at 94% 114%","150% 62% at 50% 122%"],["dawn","Dawn","85% 82% at 12% -16%","85% 82% at 90% -16%","160% 64% at 50% -22%"],["corner","Corner","78% 96% at 104% -10%","118% 140% at 104% -10%","70% 70% at -8% 112%"],["sweep","Sweep","84% 96% at -4% -8%","74% 74% at 52% 52%","84% 96% at 104% 108%"],["halo","Halo","46% 56% at 38% 36%","50% 60% at 74% 48%","90% 60% at 54% 112%"],["tide","Tide","62% 130% at -10% 46%","62% 130% at 110% 54%","90% 46% at 50% 118%"],["plain","Plain","0 0 at 0 0","0 0 at 0 0","0 0 at 0 0"]],ft=[["palette","Palette",0,0,0],["northern","Northern",165,300,250],["lagoon","Lagoon",190,240,215],["ice","Ice",215,262,235],["dusk","Dusk",275,330,250],["iris","Iris",255,300,280],["orchid","Orchid",335,290,310],["berry","Berry",355,305,330],["sunset","Sunset",35,345,310],["ember","Ember",42,15,350],["peach","Peach",20,45,330],["twilight","Twilight",268,20,300],["mint","Mint",172,205,155],["meadow","Meadow",145,180,160],["reef","Reef",25,200,230],["opal","Opal",180,345,265]],tn={pine:[190,230,165],teal:[170,235,200],forest:[175,200,150],matcha:[155,185,145],solar:[205,240,190],grove:[30,165,45],copper:[345,20,40],ember:[350,25,40],coral:[340,25,10],sand:[300,15,340],plum:[325,285,310]},Ee=[["drift","Drift"],["breathe","Breathe"],["turn","Turn"],["sway","Sway"],["orbit","Orbit"],["glimmer","Glimmer"],["still","Still"]],re={sky:"plain",glow:"palette",motion:"still"},Te=Se.map(e=>e[0]),Le=ft.map(e=>e[0]),rn=[[1,0],[.74,18],[.44,36],[.18,54],[.05,70]],nn=[62,66,52],an=(e,t)=>`--glow${e}:radial-gradient(var(--at${e}) in oklab,${rn.map(([r,n])=>`color-mix(in oklab,var(--g${e}) ${Math.round(t*r)}%,transparent) ${n}%`).join(",")},transparent 84%)`,gt={dark:[[.5,.08],[.46,.095],[.42,.08]],light:[[.86,.075],[.85,.075],[.86,.065]]},on=[-74,38,-8],te=e=>gt[e].map(([t,r],n)=>`--g${n+1}:oklch(from var(--ac) ${t} min(${r},c) calc(h + ${on[n]}))`).join(";"),Me=e=>gt[e].map(([t,r],n)=>`--g${n+1}:oklch(${t} ${r} var(--h${n+1}))`).join(";"),$o=`
:root,#fe{${Se[0].slice(2).map((e,t)=>`--at${t+1}:${e}`).join(";")}}
:root,#fe,#fe .fe-sky[data-glow="palette"]{${te("dark")}}
#fe[data-theme="light"],#fe[data-theme="light"] .fe-sky[data-glow="palette"]{${te("light")}}
#fe[data-glow="palette"] .fe-sky[data-p]{${te("dark")}}
#fe[data-theme="light"][data-glow="palette"] .fe-sky[data-p]{${te("light")}}
${Se.map(([e,,...t])=>`:is(#fe,.fe-sky)[data-sky="${e}"]{${t.map((r,n)=>`--at${n+1}:${r}`).join(";")}}`).join(`
`)}
${ft.slice(1).map(([e,,...t])=>`:is(#fe,.fe-sky)[data-glow="${e}"]{${t.map((r,n)=>`--h${n+1}:${r}`).join(";")}}`).join(`
`)}
${Object.entries(tn).map(([e,t])=>["",'[data-theme="light"]'].map(r=>`#fe[data-palette="${e}"]${r}[data-glow="palette"],#fe[data-palette="${e}"]${r} .fe-sky[data-glow="palette"],#fe${r}[data-glow="palette"] .fe-sky.fe-sky[data-p="${e}"]{${t.map((n,a)=>`--h${a+1}:${n}`).join(";")};${Me(r?"light":"dark")}}`).join(`
`)).join(`
`)}
#fe[data-glow]:not([data-glow="palette"]),#fe .fe-sky[data-glow]:not([data-glow="palette"]){${Me("dark")}}
#fe[data-theme="light"][data-glow]:not([data-glow="palette"]),#fe[data-theme="light"] .fe-sky[data-glow]:not([data-glow="palette"]){${Me("light")}}
:root,#fe,#fe .fe-sky{${nn.map((e,t)=>an(t+1,e)).join(";")};
  --ground:color-mix(in oklab,var(--bg) 90%,var(--g3))}
#fe[data-theme="light"],#fe[data-theme="light"] .fe-sky{--ground:oklch(from var(--bg) max(l,.94) c h)}
`;var _="random",sn=(e=new Date)=>Math.floor((e.getTime()-e.getTimezoneOffset()*6e4)/864e5),ht=(e,t)=>t?ht(t,e%t):e;function ut(e,t,r=sn()){for(;ht(t,e.length)!==1;)t++;return e[r*t%e.length]}var fn="bfb-recents-v1";var gn="bfb-view",vt="bfb-theme",hn="bfb-palette",bt=["slate","pine","rose","copper","teal","violet","sand","ink","ocean","forest","ember","nord","mocha","solar","grove","velvet","coral","neon","matcha","plum"],un="bfb-sky",mn="bfb-glow",vn="bfb-motion",bn="bfb-density",xn="bfb-show-hidden";var yn="bfb-settings-v1";var mt={showSidebar:!0,dateFormat:"short",terminalApp:"ghostty",terminalCmd:"",excludedFileExtensions:["pdf","html","htm"]};var wn=new WeakMap,kn=e=>Object.fromEntries(Object.entries(e).map(([t,r])=>[t,JSON.stringify(r)]));function Mn(){try{return{...mt,...JSON.parse(R(yn)??"{}")}}catch{return{...mt}}}var Sn=new Set;function xt(){let e=Mn();return wn.set(e,kn(e)),Sn.add(new WeakRef(e)),e}function yt(){try{let e=JSON.parse(R(fn)??"[]");return Array.isArray(e)?e.filter(t=>typeof t?.path=="string"):[]}catch{return[]}}var $e="bfb-home-v1";function Ce(e){let t=e.match(/^\/Users\/[^/]+/)?.[0];return t&&t!=="/Users/Shared"?(R($e)!==t&&ve($e,t),t):R($e)??""}var En=(e=xt())=>pt(e.notesRoot,Ce(""));function wt(e=xt()){let t=En(e);return t?`${t}/${(e.feedbackFile??"").trim().replace(/^\/+/,"")||"feedback.md"}`:""}var ne=(e,t,r)=>{let n=e.get();return n===_?ut(t,r):n},kt=()=>ne($n,bt,7),Mt=()=>ne(Cn,Te.filter(e=>e!==re.sky),3),St=()=>ne(On,Le.filter(e=>e!==re.glow),5),Et=()=>ne(Pn,Ee.map(e=>e[0]).filter(e=>e!==re.motion),2);function Tn(e){try{return sessionStorage.getItem(e)}catch{return null}}function Ln(e,t){try{sessionStorage.setItem(e,t)}catch{}}function V(e,t,r,n="profile"){let a=n==="tab";return{get:()=>t(a?Tn(e):R(e)),set:o=>{let i=r(o);a?Ln(e,i):ve(e,i)},onChange:o=>{a||me(i=>{i===e&&o()})}}}var L=(e,t="",r)=>V(e,n=>n??t,n=>n,r),F=(e,t,r)=>V(e,n=>t.includes(n??"")?n:r,n=>n),ae=(e,t,r="1",n="0")=>V(e,a=>a===r?!0:a===n?!1:t,a=>a?r:n);function oe(e,t,r=()=>!0,n){let a=()=>JSON.parse(JSON.stringify(t));return V(e,o=>{if(o===null)return a();try{let i=JSON.parse(o);return r(i)?i:a()}catch{return a()}},o=>JSON.stringify(o),n)}var Oe=(e,t,r=Number.isFinite)=>V(e,n=>{let a=parseInt(n??"");return r(a)?a:t},n=>String(n)),ei=oe("bfb-cm-pictures",[],Array.isArray,"tab"),ti=oe("bfb-fan-v1",{},e=>!!e&&typeof e=="object"),ri=L(gn,"details"),$n=F(hn,[_,...bt],"slate"),Cn=F(un,[_,...Te],"aurora"),On=F(mn,[_,...Le],"palette"),Pn=F(vn,[_,...Ee.map(e=>e[0])],"drift"),ni={sky:L("bfb-sky-last","aurora"),glow:L("bfb-glow-last","northern"),motion:L("bfb-motion-last","drift")},ai=Oe(bn,3,e=>e>=1&&e<=5);var oi=ae(xn,!1,"true","false"),ii=ae("bfb-dirs-first-v1",!1);var An=["notesRoot","feedbackFile","editableFolders"],si=[...An,"openWithCmds","openWith","fileMenu","terminalApp","terminalCmd","excludedFileExtensions"];var pi=F(vt,["dark","light","system"],"dark");var Hn=()=>matchMedia("(prefers-color-scheme: dark)").matches;function Tt(e){return e==="system"?Hn()?"dark":"light":e}function Lt(e){let t=()=>{document.documentElement.dataset.bfb=`${e.dataset.palette??""} ${e.dataset.theme??""}`.trim()};t(),new MutationObserver(t).observe(e,{attributes:!0,attributeFilter:["data-palette","data-theme"]})}var fi=L("bfb-app-icon","classic");var Pe="-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif",E=(e,t,r,n=Pe)=>({id:e,name:t,stack:`${r},${n}`}),Dn=[{id:"system",name:"System",stack:Pe},E("inter","Inter","Inter"),E("manrope","Manrope","Manrope"),E("open-sans","Open Sans","'Open Sans'"),E("avenir","Avenir Next","'Avenir Next',Avenir"),E("helvetica","Helvetica Neue","'Helvetica Neue',Helvetica"),E("rounded","SF Rounded","ui-rounded,'SF Pro Rounded'"),E("seravek","Seravek","Seravek"),E("charter","Charter","Charter","Georgia,serif"),E("iowan","Iowan Old Style","'Iowan Old Style'","Georgia,serif")],Rn=[{id:"system",name:"System",stack:Pe},E("inter","Inter","Inter"),E("montserrat","Montserrat","Montserrat"),E("avenir","Avenir Next","'Avenir Next',Avenir"),E("futura","Futura","Futura"),E("rounded","SF Rounded","ui-rounded,'SF Pro Rounded'"),E("gill","Gill Sans","'Gill Sans'"),E("editorial","Editorial","'PP Editorial Old'","Georgia,serif"),E("charter","Charter","Charter","Georgia,serif"),E("baskerville","Baskerville","Baskerville","Georgia,serif")],U="Menlo,Consolas,monospace",zn=[{id:"system",name:"System mono",stack:`'SF Mono',${U}`},E("jetbrains","JetBrains Mono","'JetBrains Mono'",U),E("fira","Fira Code","'Fira Code'",U),E("source","Source Code Pro","'Source Code Pro'",U),E("google","Google Sans Code","'Google Sans Code'",U)],Nn={text:L("bfb-font-text","system"),head:L("bfb-font-head","rounded"),code:L("bfb-font-code","system")},In={text:Dn,head:Rn,code:zn},_n={text:"--font-text",head:"--font-head",code:"--mono"};function $t(e){e.dataset.palette=kt(),e.dataset.sky=Mt(),e.dataset.glow=St(),e.dataset.motion=Et()}function Ct(e){for(let t of["text","head","code"]){let r=In[t];e.style.setProperty(_n[t],(r.find(n=>n.id===Nn[t].get())??r[0]).stack)}}var Fn=Je+nt+tt+et+Qe+at+rt+Xe;function ie(e,t=""){let r=document.createElement("style");r.textContent=Fn+"body{margin:0}#fe{background:none;min-height:0;height:100vh;padding:0;overflow:auto}"+t,document.head.append(r),document.body.innerHTML=`<div id="fe">${e}</div>`;let n=document.getElementById("fe");return Lt(n),{fe:n,dress(a){n.dataset.mode=a?"dark":"light",n.dataset.theme=Tt(a?"dark":"light"),$t(n),Ct(n)}}}var A=(e,t=14)=>`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,l=e=>A(e),Pt='<path d="M9.94 15.5A2 2 0 0 0 8.5 14.06l-6.14-1.58a.5.5 0 0 1 0-.96L8.5 9.94A2 2 0 0 0 9.94 8.5l1.58-6.14a.5.5 0 0 1 .96 0l1.58 6.14a2 2 0 0 0 1.44 1.44l6.14 1.58a.5.5 0 0 1 0 .96l-6.14 1.58a2 2 0 0 0-1.44 1.44l-1.58 6.14a.5.5 0 0 1-.96 0z"/><path d="M20 3v4M22 5h-4"/>',se='<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',At='<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',Ot=At+'<path d="M12 7v5l4 2"/>',Ht='<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8"/>',k={appearance:l('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'),moon:l('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>'),preview:l('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M15 3v18"/>'),files:l(Ht),exclusions:l('<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="M9 12h6"/>'),notes:l('<path d="M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8z"/><path d="M15 3v4a2 2 0 0 0 2 2h4"/>'),tab:l('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M12 13v5M9.5 15.5h5"/>'),phone:l('<rect width="12" height="20" x="6" y="2" rx="2.5"/><path d="M11 18h2"/>'),terminal:l('<path d="m7 11 2-2-2-2M11 13h4"/><rect width="18" height="18" x="3" y="3" rx="2"/>'),power:l('<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.77.04"/>'),data:l('<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>'),ai:l(Pt),keyboard:l('<rect width="20" height="16" x="2" y="4" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/>'),reset:l(At),history:l(Ot),add:l('<path d="M5 12h14M12 5v14"/>'),export:l('<path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>'),import:l('<path d="M12 3v12M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/>'),warm:l('<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'),unload:l('<path d="M2 12h20M12 2v20m-8.5-15L20.5 17M20.5 7 3.5 17M9 4l3 2 3-2M9 20l3-2 3 2"/>'),close:l('<path d="M18 6 6 18M6 6l12 12"/>'),more:l('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'),fmtBold:l('<path d="M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8"/>'),fmtItalic:l('<path d="M19 4h-9M14 20H5M15 4 9 20"/>'),bug:l('<path d="m8 2 1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3.003 3.003 0 1 1 6 0v1"/><path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6M12 20v-9M6.53 9C4.6 8.8 3 7.1 3 5M6 13H2M3 21c0-2.1 1.7-3.9 3.8-4M20.97 5c0 2.1-1.6 3.8-3.5 4M22 13h-4M17.2 17c2.1.1 3.8 1.9 3.8 4"/>'),chevronDown:l('<path d="m6 9 6 6 6-6"/>'),train:l('<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M9 21l2-4M15 21l-2-4"/><path d="M9 14h.01M15 14h.01"/>'),areas:l('<circle cx="8.5" cy="9" r="5.5"/><circle cx="16" cy="15" r="5"/>'),fmtCode:l('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>'),fmtStrike:l('<path d="M16 4H9a3 3 0 0 0-2.83 4M14 12a4 4 0 0 1 0 8H6M4 12h16"/>'),fmtHeading:l('<path d="M6 12h12M6 20V4M18 20V4"/>'),fmtQuote:l('<path d="M17 6H3M21 12H8M21 18H8M3 12v6"/>'),fmtOlist:l('<path d="M10 12h11M10 18h11M10 6h11M4 10h2M4 6h1v4M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>'),list:l('<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>'),task:l('<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>'),docTabs:l('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M9 3v6M15 3v6"/>'),table:l('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M3 9h18M3 15h18M12 3v18"/>'),image:l('<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>'),refresh:l('<path d="M21 12a9 9 0 1 1-2.6-6.4L21 8"/><path d="M21 3v5h-5"/>'),versions:l(Ot),external:l('<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>'),pin:l('<path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>'),star:l('<path d="M11.53 2.3a.53.53 0 0 1 .95 0l2.31 4.68a2.12 2.12 0 0 0 1.6 1.16l5.16.76a.53.53 0 0 1 .3.9l-3.74 3.64a2.12 2.12 0 0 0-.61 1.88l.88 5.14a.53.53 0 0 1-.77.56l-4.62-2.43a2.12 2.12 0 0 0-1.97 0L6.4 21.02a.53.53 0 0 1-.77-.56l.88-5.14a2.12 2.12 0 0 0-.61-1.88L2.16 9.8a.53.53 0 0 1 .29-.9l5.17-.76a2.12 2.12 0 0 0 1.6-1.16z"/>'),tag:l('<path d="M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.7 8.7a2.43 2.43 0 0 0 3.42 0l6.58-6.58a2.43 2.43 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1" fill="currentColor"/>'),palette:l('<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/><circle cx="13.5" cy="6.5" r="1" fill="currentColor"/><circle cx="17.5" cy="10.5" r="1" fill="currentColor"/><circle cx="8.5" cy="7.5" r="1" fill="currentColor"/><circle cx="6.5" cy="12.5" r="1" fill="currentColor"/>'),zoomIn:l('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M11 8v6M8 11h6"/>'),zoomOut:l('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35M8 11h6"/>'),actualSize:l('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m7.5 9 1.5-1v8M15 9l1.5-1v8M12 10.5v.01M12 14.5v.01"/>'),rotate:l('<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>'),flip:l('<path d="m3 7 5 5-5 5zM21 7l-5 5 5 5zM12 2v2M12 8v2M12 14v2M12 20v2"/>'),fit:l('<path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3"/>'),size:l('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),rename:l('<path d="M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6"/><path d="M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7"/><path d="M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1"/><path d="M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1"/><path d="M9 6v12"/>'),edit:l('<path d="M21.17 6.81a1 1 0 0 0-3.99-3.99L3.84 16.17a2 2 0 0 0-.5.83l-1.32 4.35a.5.5 0 0 0 .62.62l4.35-1.32a2 2 0 0 0 .83-.5z"/><path d="m15 5 4 4"/>'),trash:l('<path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2M10 11v6M14 11v6"/>'),prev:l('<path d="m15 18-6-6 6-6"/>'),next:l('<path d="m9 18 6-6-6-6"/>'),folderOpen:l('<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>'),copy:l(se),copyPath:l(se+'<path d="m13 18 5-5"/>'),copyName:l(se+'<path d="M12 12.5h6M15 12.5V18"/>'),attach:l('<path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48"/>'),opinion:l('<path d="M17 18a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2"/><rect width="18" height="18" x="3" y="4" rx="2"/><circle cx="12" cy="10" r="2"/><path d="M8 2v2M16 2v2"/>'),quote:l('<path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/><path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"/>'),check:l('<path d="M20 6 9 17l-5-5"/>'),eye:l('<path d="M2.06 12.35a1 1 0 0 1 0-.7 10.75 10.75 0 0 1 19.88 0 1 1 0 0 1 0 .7 10.75 10.75 0 0 1-19.88 0"/><circle cx="12" cy="12" r="3"/>'),mic:l('<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>'),play:l('<path d="M6 3.5v17l14-8.5z"/>'),stop:l('<rect width="14" height="14" x="5" y="5" rx="2"/>'),lock:l('<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),clock:l('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),send:l('<path d="M12 19V5M5 12l7-7 7 7"/>'),plane:l('<path d="M14.54 21.69a.5.5 0 0 0 .94-.03l6.5-19a.5.5 0 0 0-.64-.63l-19 6.5a.5.5 0 0 0-.02.93l7.93 3.18a2 2 0 0 1 1.11 1.11z"/><path d="m21.85 2.15-10.94 10.94"/>'),file:l('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>'),split:l('<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/>'),pickText:l('<path d="M5 3a2 2 0 0 0-2 2M19 3a2 2 0 0 1 2 2M21 19a2 2 0 0 1-2 2M5 21a2 2 0 0 1-2-2M9 3h1M9 21h1M14 3h1M14 21h1M3 9v1M21 9v1M3 14v1M21 14v1M7 8h8M7 12h10M7 16h6"/>'),comment:l('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),contents:l('<path d="M15 12H3M17 18H3M21 6H3"/>'),info:l('<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>'),circle:l('<circle cx="12" cy="12" r="9"/>'),disk:l('<path d="M22 12H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><path d="M6 16h.01M10 16h.01"/>'),dashboard:l('<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>'),archive:l('<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>'),expand:l('<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>'),circleDashed:l('<path d="M10.1 2.18a9.93 9.93 0 0 1 3.8 0M17.6 3.71a9.95 9.95 0 0 1 2.69 2.7M21.82 10.1a9.93 9.93 0 0 1 0 3.8M20.29 17.6a9.95 9.95 0 0 1-2.7 2.69M13.9 21.82a9.94 9.94 0 0 1-3.8 0M6.4 20.29a9.95 9.95 0 0 1-2.69-2.7M2.18 13.9a9.93 9.93 0 0 1 0-3.8M3.71 6.4a9.95 9.95 0 0 1 2.7-2.69"/>'),circleCheck:l('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>'),at:l('<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>'),stack:l('<path d="m12.83 2.18 8.58 3.9a1 1 0 0 1 0 1.83l-8.58 3.9a2 2 0 0 1-1.66 0L2.6 7.91a1 1 0 0 1 0-1.83l8.58-3.9a2 2 0 0 1 1.66 0z"/><path d="m22 12.5-9.17 4.16a2 2 0 0 1-1.66 0L2 12.5"/>'),link:l('<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>'),bot:l('<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/>'),copyImage:l(se)},Y={home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',docs:Ht,recent:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',ask:Pt,desk:'<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8M12 17v4"/>',down:'<path d="M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',pics:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.09-3.09a2 2 0 0 0-2.82 0L6 21"/>',apps:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',root:'<path d="M22 12H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11zM6 16h.01M10 16h.01"/>',scrnsh:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="m8 12 3 3 5-6"/>',bm:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',tabset:'<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65M22 12.65l-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',help:'<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>',gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>'};var Si=A('<path d="m3 16 4 4 4-4M7 20V4M11 4h10M11 8h7M11 12h4"/>',14),Ei=A('<path d="M10 20a1 1 0 0 0 .55.9l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .52-1.34L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.74 1.67l7.22 7.99A2 2 0 0 1 10 14z"/>',14),jn={1:[[.5,.5]],3:[[.25,.25],[.5,.5],[.75,.75]],5:[[.25,.25],[.75,.25],[.5,.5],[.25,.75],[.75,.75]]},Kn=([e,t])=>`M${e-.1} ${t}a.1 .1 0 1 0 .2 0a.1 .1 0 1 0 -.2 0z`,Ae=(e,t,r)=>`<path transform="matrix(${t})" opacity="${r}" fill-rule="evenodd" d="M.16 .04H.84Q.96 .04 .96 .16V.84Q.96 .96 .84 .96H.16Q.04 .96 .04 .84V.16Q.04 .04 .16 .04z${jn[e].map(Kn).join("")}"/>`,Ti=`<svg class="fe-die" viewBox="0 0 48 48" aria-hidden="true">${Ae(5,"17 9.5 -17 9.5 24 5",.95)+Ae(3,"17 9.5 0 19 7 14.5",.6)+Ae(1,"17 -9.5 0 19 24 24",.78)}</svg>`;var Dt={plan:["map","blue","What will be done, in what order"],spec:["clipboard","blue","What a thing must do"],architecture:["layers","purple","How a system is put together"],design:["palette","pink","How a thing should look or work"],decision:["scale","orange","A choice and why"],proposal:["bulb","yellow","An idea put forward"],brief:["target","teal","The ask, handed to someone"],report:["chart","teal","What was done or found, for a reader"],review:["eye","purple","A look over someone's work"],audit:["shield","red","A check against rules or risks"],findings:["search","orange","What a search or check turned up"],research:["telescope","blue","What outside sources say"],checkpoint:["flag","green","Where a session stopped, to pick up again"],handoff:["handoff","green","Finished work passed back"],notes:["pen","yellow","Loose notes"],log:["clock","teal","What happened, in order"],todo:["list","orange","Things to do"],feedback:["chat","orange","Bugs and wishes"],bug:["bug","red","A fault and its cause"],guide:["book","green","How to do something"],readme:["home","blue","The front page of a project"],reference:["link","blue","Facts to look up"],release:["rocket","purple","What changed in a version"],status:["pulse","green","Where things stand"],test:["test","teal","What to check, and the results"],data:["db","teal","Numbers and tables"],prompt:["sparkle","purple","Words for a model"],agent:["bot","purple","Rules or a role for an agent"],meeting:["people","pink","A call or a meeting"],directions:["compass","blue","Where a project is going"]};var Rt={stat:{args:{},reply:"stat",fields:{root:"string",count:"number"}},list:{args:{},reply:"list",fields:{notes:"array"}},read:{args:{},reply:"note",fields:{rel:"string",text:"string",mtime:"number"}},write:{args:{text:"string",expectMtime:"number?"},reply:"written",fields:{rel:"string",mtime:"number"},writes:!0},create:{args:{text:"string?"},reply:"written",fields:{rel:"string",mtime:"number"},writes:!0},writeBinary:{args:{base64:"string"},reply:"written",fields:{rel:"string",mtime:"number"},writes:!0},rename:{args:{to:"string"},reply:"renamed",fields:{rel:"string",to:"string"},writes:!0},delete:{args:{notes:"boolean?"},reply:"deleted",fields:{rel:"string",trashed:"string"},writes:!0},trashList:{args:{},reply:"trash",fields:{notes:"array"}},restore:{args:{trashed:"string",to:"string?",notes:"boolean?"},reply:"restored",fields:{rel:"string",trashed:"string"},writes:!0},purge:{args:{trashed:"string"},reply:"purged",fields:{trashed:"string"},writes:!0},piShow:{args:{},reply:"pi",fields:{ok:"boolean",message:"string"}},history:{args:{},reply:"history",fields:{versions:"array",repo:"boolean"}},version:{args:{sha:"string"},reply:"version",fields:{sha:"string",text:"string"}},search:{args:{query:"string?"},reply:"search",fields:{hits:"array"}},fileRead:{args:{offset:"number?"},reply:"file",fields:{text:"string",mtime:"number"}},fileStat:{args:{},reply:"fstat",fields:{mtime:"number",size:"number"}},fileWrite:{args:{text:"string",expectMtime:"number"},reply:"written",fields:{mtime:"number",backup:"string"},writes:!0},fileCreate:{args:{text:"string"},reply:"written",fields:{mtime:"number"},writes:!0},fileTrash:{args:{rels:"array"},reply:"fileTrashed",fields:{moved:"array",left:"number"},writes:!0,own:!0},fileUntrash:{args:{moved:"array"},reply:"fileBack",fields:{paths:"array",left:"number"},writes:!0,own:!0},commentsRead:{args:{},reply:"comments",fields:{threads:"array",where:"string",companion:"string",stamp:"string",notes:"array",doc:"object?"}},commentsWrite:{args:{ops:"array"},reply:"comments",fields:{threads:"array",where:"string",companion:"string",stamp:"string",notes:"array",doc:"object?"},writes:!0},suggestAccept:{args:{thread:"string",comment:"string",start:"number",end:"number",expectMtime:"number"},reply:"comments",fields:{threads:"array",where:"string",companion:"string",stamp:"string",notes:"array",doc:"object?",text:"string",mtime:"number"},writes:!0},commentsSearch:{args:{query:"string?"},reply:"commentsSearch",fields:{hits:"array"}},docsIndex:{args:{},reply:"docsIndex",fields:{docs:"array"}},people:{args:{},reply:"people",fields:{peers:"array"}},sendThread:{args:{thread:"string",to:"string"},reply:"sent",fields:{to:"string",thread:"string"}},find:{args:{q:"object"},reply:"found",fields:{files:"array",names:"array",end:"object"}},around:{args:{path:"string",line:"number?"},reply:"around",fields:{from:"number",total:"number",lines:"array"}},archive:{args:{path:"string"},reply:"archive",fields:{kind:"string",bytes:"number",capped:"boolean",entries:"array"}},archiveFile:{args:{path:"string",name:"string"},reply:"archiveFile",fields:{size:"number",cut:"boolean",base64:"string"}},office:{args:{path:"string",sheet:"number?"},reply:"office",fields:{kind:"string",names:"array",at:"number"}},fileHead:{args:{path:"string"},reply:"fileHead",fields:{size:"number",base64:"string"}},keepFile:{args:{name:"string",base64:"string"},reply:"keptFile",fields:{path:"string"},own:!0},unmapped:{args:{path:"string"},reply:"unmapped",fields:{kept:"boolean"},desk:!0},projectOf:{args:{path:"string?"},reply:"projectOf",fields:{project:"string?"}},lately:{args:{path:"string?",recent:"array?"},reply:"lately",fields:{project:"string?",files:"array"}},pdf:{args:{html:"string"},reply:"pdf",fields:{base64:"string"}},picture:{args:{html:"string"},reply:"picture",fields:{base64:"string"}},docIcons:{args:{path:"string"},reply:"docIcons",fields:{icons:"object"}},home:{args:{},reply:"home",fields:{home:"string"}},finderPlaces:{args:{},reply:"finderPlaces",fields:{favourites:"array",disks:"array"}},netDisk:{args:{action:"string?",device:"string?",address:"string?",share:"string?",shares:"array?"},reply:"netDisk",fields:{disks:"array"},own:!0},terminalAsks:{args:{filed:"array?",localOnly:"boolean?"},reply:"terminalAsks",fields:{list:"array"},desk:!0},dpPages:{args:{},reply:"dpPages",fields:{pages:"array",goals:"array?"}},prStates:{args:{urls:"array"},reply:"prStates",fields:{prs:"object"}},directionsDocs:{args:{},reply:"directionsDocs",fields:{docs:"array"}},dp:{args:{verb:"string",slug:"string"},reply:"dp",fields:{result:"any"}},captures:{args:{},reply:"captures",fields:{takes:"array",texts:"object"}},captureSave:{args:{do:"string",id:"string",base64:"string?",text:"string?",was:"string?",n:"number?",line:"number?",seconds:"number?",replace:"number?"},reply:"captures",fields:{takes:"array",texts:"object"},writes:!0},captureWords:{args:{id:"string",n:"number"},reply:"captures",fields:{takes:"array",texts:"object"}},hear:{args:{base64:"string",mime:"string?"},reply:"heard",fields:{text:"string"}},hearWarm:{args:{form:"boolean?"},reply:"warmed",fields:{ok:"boolean"}},hearMeant:{args:{text:"string"},reply:"meant",fields:{to:"string",text:"string",when:"string"}},hearForm:{args:{fields:"array",text:"string"},reply:"formFilled",fields:{fills:"array",left:"string"}},syncState:{args:{},reply:"syncState",fields:{repo:"boolean",state:"object?"}},savedList:{args:{},reply:"saved",fields:{exists:"boolean",items:"array",tags:"object?"}},savedSync:{args:{writes:"array?",removes:"array?",tags:"object?",createOnly:"boolean?",expect:"object?"},reply:"savedSynced",fields:{written:"array",skipped:"array",removed:"array",changed:"array",stamps:"object"},writes:!0},services:{args:{},reply:"services",fields:{services:"array"}},service:{args:{name:"string",action:"string?"},reply:"service",fields:{name:"string",up:"boolean",url:"string"}},pick:{args:{start:"string?",kind:"string?"},reply:"picked",fields:{root:"string"},desk:!0},phone:{args:{action:"string?"},reply:"phone",fields:{on:"boolean",server:"boolean",served:"boolean",url:"string",why:"string"},desk:!0},phoneSeed:{args:{kv:"object"},reply:"seeded",fields:{},desk:!0},svc_seen:{args:{port:"any"},reply:"svc_seen",fields:{},desk:!0}};var z=class extends Error{constructor(r,n){super(n);this.code=r;this.name="NotesError"}};var Vn="com.better_file_browser.notes",Un=e=>Array.isArray(e)?"array":typeof e;function Yn(e,t){let r=Rt[e],n=t;return!r||!n||typeof n!="object"||n.t!==r.reply?"kind":Object.entries(r.fields).find(([a,o])=>{let i=n[a];if(i==null)return!o.endsWith("?")&&(o!=="any"||i===void 0);let f=o.replace("?","");return f!=="any"&&Un(i)!==f})?.[0]??""}function u(e){return new Promise((t,r)=>{try{chrome.runtime.sendMessage({type:"bfb-native-oneshot",host:Vn,payload:e},n=>{let a=chrome.runtime.lastError;if(a||!n)return r(new z("unavailable",a?.message||"no answer from the extension worker"));if(!n.ok)return r(new z("unavailable",n.error||"notes host not installed"));let o=n.response;if(o?.t==="error")return r(new z(String(o.code),String(o.message)));let i=Yn(e.op,o);if(i)return r(new z("notes_bad_reply",`the answer to ${e.op} came without its ${i}`));t(o)})}catch(n){r(new z("unavailable",String(n)))}})}var Gn=(e,t)=>u({op:"fileRead",root:e,rel:t}),H={stat:e=>u({op:"stat",root:e}),list:e=>u({op:"list",root:e}).then(t=>t.notes),read:(e,t)=>u({op:"read",root:e,rel:t}),write:(e,t,r,n)=>u({op:"write",root:e,rel:t,text:r,expectMtime:n}),create:(e,t,r="")=>u({op:"create",root:e,rel:t,text:r}),rename:(e,t,r)=>u({op:"rename",root:e,rel:t,to:r}),writeBinary:(e,t,r)=>u({op:"writeBinary",root:e,rel:t,base64:r}),delete:(e,t)=>u({op:"delete",root:e,rel:t,notes:!0}),deleteFile:(e,t)=>u({op:"delete",root:e,rel:t}),trashList:e=>u({op:"trashList",root:e}).then(t=>t.notes),restore:(e,t,r)=>u({op:"restore",root:e,trashed:t,to:r,notes:!0}),restoreFile:(e,t,r)=>u({op:"restore",root:e,trashed:t,to:r}),purge:(e,t)=>u({op:"purge",root:e,trashed:t}),piShow:(e,t)=>u({op:"piShow",root:e,rel:t}),pick:(e,t)=>u({op:"pick",start:e,kind:t}).then(r=>r.root),home:()=>u({op:"home"}).then(e=>e.home),history:(e,t)=>u({op:"history",root:e,rel:t}),version:(e,t,r)=>u({op:"version",root:e,rel:t,sha:r}),search:(e,t)=>u({op:"search",root:e,query:t}).then(r=>r.hits),fileRead:Gn,fileStat:(e,t)=>u({op:"fileStat",root:e,rel:t}),fileTrash:(e,t)=>u({op:"fileTrash",root:e,rels:t}),fileUntrash:e=>u({op:"fileUntrash",moved:e}),commentsRead:(e,t)=>u({op:"commentsRead",root:e,rel:t}),commentsWrite:(e,t,r)=>u({op:"commentsWrite",root:e,rel:t,ops:r}),suggestAccept:(e,t,r)=>u({op:"suggestAccept",root:e,rel:t,...r}),finderPlaces:()=>u({op:"finderPlaces"}).then(({favourites:e,disks:t,network:r=[]})=>({favourites:e,disks:t,network:r})),netDisk:e=>u({op:"netDisk",...e}),prStates:e=>u({op:"prStates",urls:e}).then(t=>t.prs??{}),dpPages:()=>u({op:"dpPages"}).then(e=>e.pages??[]),dpWaiting:()=>u({op:"dpPages"}).then(e=>({pages:e.pages??[],goals:e.goals??[]})),directionsDocs:()=>u({op:"directionsDocs"}).then(e=>e.docs??[]),dp:(e,t,r)=>u({op:"dp",verb:e,slug:t,payload:r}).then(n=>n.result),captures:e=>u({op:"captures",root:e}),captureSave:(e,t)=>u({op:"captureSave",root:e,...t}),captureWords:(e,t,r)=>u({op:"captureWords",root:e,id:t,n:r}),hear:(e,t)=>u({op:"hear",base64:e,mime:t}).then(r=>r.text),hearWarm:(e=!1)=>u({op:"hearWarm",form:e}).then(t=>t.ok),hearMeant:e=>u({op:"hearMeant",text:e}),hearForm:(e,t)=>u({op:"hearForm",fields:e,text:t}),find:e=>u({op:"find",q:e}),around:(e,t)=>u({op:"around",path:e,line:t}),archive:e=>u({op:"archive",path:e,parts:!0}),office:(e,t=0)=>u({op:"office",path:e,sheet:t,parts:!0}),keepFile:(e,t)=>u({op:"keepFile",name:e,base64:t}).then(r=>r.path),archiveFile:(e,t)=>u({op:"archiveFile",path:e,name:t,parts:!0}),fileHead:e=>u({op:"fileHead",path:e}),unmapped:e=>u({op:"unmapped",path:e}).then(()=>{},()=>{}),projectOf:e=>u({op:"projectOf",path:e}).then(t=>t.project),lately:(e,t)=>u({op:"lately",path:e,recent:t}),pdf:e=>u({op:"pdf",html:e,parts:!0}).then(t=>t.base64),terminalAsks:e=>u({op:"terminalAsks",...e}).then(t=>t.list??[]),picture:e=>u({op:"picture",html:e,parts:!0}).then(t=>t.base64),docIcons:e=>u({op:"docIcons",path:e}).then(t=>t.icons??{}),docsIndex:()=>u({op:"docsIndex"}).then(e=>e.docs??[]),people:()=>u({op:"people"}).then(e=>e.peers??[]),sendThread:(e,t,r,n)=>u({op:"sendThread",root:e,rel:t,thread:r,to:n}),phone:(e="status")=>u({op:"phone",action:e}),commentsSearch:e=>u({op:"commentsSearch",query:e}).then(t=>t.hits??[]),syncState:e=>u({op:"syncState",root:e}),savedList:e=>u({op:"savedList",root:e}),savedSync:(e,t)=>u({op:"savedSync",root:e,...t}),services:()=>u({op:"services"}).then(e=>e.services??[]),service:(e,t)=>u({op:"service",name:e,action:t}),phoneSeed:e=>u({op:"phoneSeed",kv:e}),fileCreate:(e,t,r)=>u({op:"fileCreate",root:e,rel:t,text:r}),fileWrite:(e,t,r,n)=>u({op:"fileWrite",root:e,rel:t,text:r,expectMtime:n})};var zt=e=>/directions[^/]*\.md$/i.test(e);var Nt=Dt;var It=oe("bfb-doc-icons-v1",{},e=>!!e&&typeof e=="object"),_t=null,qn=()=>_t??={...It.get()};It.onChange(()=>{_t=null});var Jn=/\/_(?:\d{8}-[^/]+|checkpoint|precompact-checkpoint)\.claude\.md$/;function Xn(e){return zt(e)?"directions":e===wt()?"feedback":Jn.test(e)?"checkpoint":""}function Ft(e){let t=qn()[e];if(!t){let a=Xn(e);return a?{icon:a,color:""}:null}let[r,n=""]=t.split(" ");return{icon:r==="-"?"":r,color:n}}var Wt={js:"#f0db4f",mjs:"#f0db4f",cjs:"#f0db4f",ts:"#3178c6",tsx:"#61dafb",jsx:"#61dafb",html:"#e34c26",htm:"#e34c26",xml:"#e06c75",vue:"#42b883",svelte:"#ff3e00",css:"#264de4",scss:"#cc6699",less:"#1d365d",json:"#00b894",yaml:"#cc2936",yml:"#cc2936",toml:"#9c4221",md:"#a8b4c1",mdx:"#a8b4c1",txt:"#c0c8d0",rst:"#c0c8d0",py:"#3776ab",rb:"#cc342d",go:"#00add8",rs:"#dea584",java:"#ed8b00",kt:"#7f52ff",swift:"#f05138",dart:"#0175c2",sh:"#4eaa25",bash:"#4eaa25",zsh:"#4eaa25",fish:"#4eaa25",c:"#a8b9cc",cpp:"#00599c",h:"#a8b9cc",cs:"#239120",php:"#777bb4",r:"#276dc2",sql:"#e38d13",db:"#e38d13",sqlite:"#e38d13",pdf:"#e44c38",png:"#9b59b6",jpg:"#9b59b6",jpeg:"#9b59b6",gif:"#9b59b6",svg:"#ff9900",webp:"#9b59b6",ico:"#9b59b6",avif:"#9b59b6",mp4:"#e74c3c",mov:"#e74c3c",avi:"#e74c3c",mkv:"#e74c3c",webm:"#e74c3c",mp3:"#e67e22",wav:"#e67e22",flac:"#e67e22",ogg:"#e67e22",m4a:"#e67e22",zip:"#795548",tar:"#795548",gz:"#795548",rar:"#795548","7z":"#795548",env:"#ffd700",dockerfile:"#2496ed",lock:"#8b949e"};var Bt='<svg class="chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m2.5 4.5 3.5 3 3.5-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';var He=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),De=e=>e.map(t=>t/255).map(t=>t<=.03928?t/12.92:((t+.055)/1.055)**2.4).reduce((t,r,n)=>t+r*[.2126,.7152,.0722][n],0),Qn=De(He("#fafbfe")),Zn=De(He("#1b222c")),ea=3;function jt(e,t){let r=He(e),n=t?255:0,a=t?Zn:Qn,o=r;for(let i=0;i<=1;i+=.05){o=r.map(c=>Math.round(c+(n-c)*i));let f=De(o);if((Math.max(f,a)+.05)/(Math.min(f,a)+.05)>=ea)break}return"#"+o.map(i=>i.toString(16).padStart(2,"0")).join("")}var Kt=new Map,ta=e=>Kt.get(e)??Kt.set(e,[jt(e,!1),jt(e,!0)]).get(e);function ra(e){let t=Wt[e.toLowerCase()]??"#6e7681",r=`var(--fi,${t})`,[n,a]=ta(t),o=e.length<=3?e.toUpperCase():e.slice(0,3).toUpperCase();return`<svg data-fi style="--fi-l:${n};--fi-d:${a}" width="16" height="18" viewBox="0 0 16 18" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 0.5h8l5.5 5.5V17a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5V1A.5.5 0 0 1 2 0.5z" fill="${r}" fill-opacity=".1" stroke="${r}" stroke-width="1.1"/>
    <path d="M10 0.5v5.5h5.5" fill="none" stroke="${r}" stroke-width="1.1"/>
    <text x="8" y="14.5" text-anchor="middle" font-family="'SF Mono',Menlo,Consolas,monospace" font-size="4.5" font-weight="700" fill="${r}">${o}</text>
  </svg>`}function na(e){return ke(e)===e?ct(e):/^(#[0-9a-fA-F]{3,8}|var\(--nc-[a-z]+\))$/.test(e)||/^[a-zA-Z]{1,20}$/.test(e)?e:"#6e7681"}var le={image:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3-3a2 2 0 0 0-3 0L6 21"/>',archive:'<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8M10 12h4"/>',lock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',key:'<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>',test:'<path d="M9 2v6L4 18a2 2 0 0 0 1.8 3h12.4a2 2 0 0 0 1.8-3L15 8V2M8 2h8M7 14h10"/>',box:'<path d="M21 8 12 3 3 8v8l9 5 9-5zM3 8l9 5 9-5M12 13v8"/>',cloud:'<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9"/>',db:'<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>',code:'<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',terminal:'<path d="m4 17 6-6-6-6M12 19h8"/>',book:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',bug:'<rect width="8" height="14" x="8" y="6" rx="4"/><path d="M19 7l-3 2M5 7l3 2M19 19l-3-2M5 19l3-2M20 13h-4M4 13h4M10 4l1 2M14 4l-1 2"/>',music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',video:'<rect width="14" height="12" x="2" y="6" rx="2"/><path d="m22 8-6 4 6 4z"/>',chart:'<path d="M3 3v18h18M7 16v-4M12 16V8M17 16v-7"/>',shield:'<path d="M20 13c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V5l8-3 8 3z"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/>',branch:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="8" r="3"/><path d="M6 9v6M18 11a6 6 0 0 1-6 6H9"/>',bot:'<rect width="16" height="12" x="4" y="8" rx="2"/><path d="M12 8V4H8M2 14h2M20 14h2M15 13v2M9 13v2"/>',sparkle:'<path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z"/>',map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15"/>',clipboard:'<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 12h6M9 16h6"/>',layers:'<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5"/>',palette:'<path d="M12 2a10 10 0 1 0 0 20c1.7 0 2-1.5 1.3-2.5-1-1.5 0-3.5 2-3.500H18a4 4 0 0 0 4-4c0-5.5-4.5-10-10-10z"/><path d="M8 8h.01M14 6.500h.01M17.5 10.500h.01M6.5 13h.01"/>',scale:'<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',bulb:'<path d="M9 18h6M10 22h4M15 14c.2-1 .7-1.7 1.5-2.500A5 5 0 0 0 18 8 6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.8.8 1.3 1.5 1.5 2.5"/>',target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',telescope:'<path d="m3 13 12-7 3 6-12 5zM15 6l3-2 3 7-3 1M9 16l-2 6M11 15l4 7M3 13l1.5 4"/>',flag:'<path d="M4 22V4c4-3 8 3 16 0v11c-8 3-12-3-16 0"/>',handoff:'<path d="M3 8h14M13 4l4 4-4 4M21 16H7M11 12l-4 4 4 4"/>',pen:'<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.500zM15 5l4 4"/>',clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',list:'<path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8"/>',chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',home:'<path d="m3 10 9-8 9 8v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10"/>',link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19"/>',rocket:'<path d="M12 15 9 12c1-5 4-10 12-10 0 8-5 11-10 13zM9 12H4l3-5h5M12 15v5l5-3v-5M4 17c-1 1-1 4-1 4s3 0 4-1"/>',pulse:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',people:'<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M16 3.200a4 4 0 0 1 0 7.600M22 21v-2a4 4 0 0 0-3-3.9"/>',compass:'<circle cx="12" cy="12" r="10"/><path d="m16 8-2 6-6 2 2-6z"/>',wrench:'<path d="M14.5 6.500a4 4 0 0 1 5-5l-2.5 2.5 1 2 2 1 2.5-2.500a4 4 0 0 1-5 5L8 19a2.5 2.5 0 0 1-3.5-3.500z"/>',calendar:'<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 6L2 7"/>',money:'<path d="M12 2v20M17 6H9.500a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',cup:'<path d="M4 8h13v7a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 9h1.500a3 3 0 0 1 0 6H17M8 2v2M12 2v2"/>',plane:'<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>'};function aa(e,t,r){let n=na(t),a=`<path d="M2 0.5h8l5.5 5.5V17a.5.5 0 0 1-.5.5H2a.5.5 0 0 1-.5-.5V1A.5.5 0 0 1 2 0.5z" fill="${n}" fill-opacity="0.12" stroke="${n}" stroke-width="1.1"/>
    <path d="M10 0.5L15.5 6H10z" fill="${n}" fill-opacity="0.75"/>`;if(r&&le[r])return`<svg width="16" height="18" viewBox="0 0 16 18" xmlns="http://www.w3.org/2000/svg">${a}
    <svg x="3" y="7" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="${n}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${le[r]}</svg></svg>`;let i=String(e||"?").slice(0,4).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");return`<svg width="16" height="18" viewBox="0 0 16 18" xmlns="http://www.w3.org/2000/svg">${a}
    <text x="8" y="14.5" text-anchor="middle" font-family="'SF Mono',Menlo,Consolas,monospace" font-size="4.5" font-weight="700" fill="${n}">${i}</text>
  </svg>`}var oa=e=>{let t=Nt[e.icon];return[t?.[0]??(le[e.icon]?e.icon:""),e.color||(t?.[1]??"")]};function ia(e){let[t,r]=oa(e),n=r?`var(--nc-${r})`:"var(--mt)";return t?`<svg data-mark width="16" height="18" viewBox="0 -1.5 24 27" fill="none" stroke="${n}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg">${le[t]}</svg>`:aa("MD",r?n:Wt.md)}function Vt(e){let t=Ft(e),r=e.slice(e.lastIndexOf("/")+1);return t?ia(t):ra(r.includes(".")?r.split(".").pop().toLowerCase():"")}var ls={...Object.fromEntries(Object.entries(Y).map(([e,t])=>[e,A(t)])),drag:'<svg width="10" height="14" viewBox="0 0 10 14"><circle cx="3" cy="3" r="1.2" fill="currentColor"/><circle cx="3" cy="7" r="1.2" fill="currentColor"/><circle cx="3" cy="11" r="1.2" fill="currentColor"/><circle cx="7" cy="3" r="1.2" fill="currentColor"/><circle cx="7" cy="7" r="1.2" fill="currentColor"/><circle cx="7" cy="11" r="1.2" fill="currentColor"/></svg>'};var sa=()=>typeof matchMedia!="function"||matchMedia("(prefers-reduced-motion: reduce)").matches;var la=2500;function Ut(e){let t=document.getElementById("fe");if(!(!t||sa()||!e.showPopover||"booting"in t.dataset||document.documentElement.classList.contains("bfb-web")))try{ca(e,t)}catch{document.querySelectorAll(".fe-leaving").forEach(r=>r.remove())}}var de=null;function da(){return de||(de=new CSSStyleSheet,de.replaceSync([...document.head.querySelectorAll("style")].map(e=>e.textContent??"").join(`
`)+"*,*::before,*::after{animation:none!important;transition:none!important}#fe{display:contents!important}")),de}function ca(e,t){let r=e.getBoundingClientRect();if(!r.width||!r.height)return;let n=[],a=h=>{if(n.length>=la||/^(IFRAME|EMBED|CANVAS|VIDEO|AUDIO)$/.test(h.tagName))return null;let x=h.cloneNode(!1);if(n.push([h,x]),h.checkVisibility())for(let y of h.childNodes){let S=y.nodeType===1?a(y):y.cloneNode();if(!S)return null;x.append(S)}return x},o=a(e);if(!o)return;o.removeAttribute("popover"),Object.assign(o.style,{position:"fixed",inset:"auto",left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px",maxWidth:"none",maxHeight:"none",margin:"0"});let i=document.createElement("div");i.className="fe-leaving",i.inert=!0,i.setAttribute("aria-hidden","true"),i.setAttribute("popover","manual");let f=i.attachShadow({mode:"open"});f.adoptedStyleSheets=[da()];let c=t.cloneNode(!1);c.append(o),f.append(c),t.append(i),i.showPopover();for(let[h,x]of n)h.scrollTop&&(x.scrollTop=h.scrollTop),(h instanceof HTMLTextAreaElement||h instanceof HTMLInputElement&&h.type!=="file")&&(x.value=h.value,x.checked=h.checked);let m=()=>i.remove(),g=o.querySelector(".fe-dlg-box,.panel,.fe-pal"),d=getComputedStyle(e).getPropertyValue("--rise").trim()||"0px";(g??o).animate([{transform:"none"},{transform:g?"translateY(8px) scale(.985)":`translateY(${d}) scale(.97)`}],{duration:140,easing:"ease-in",fill:"forwards"}),o.animate([{opacity:1},{opacity:0}],{duration:140,easing:"ease-out",fill:"forwards"}).finished.then(m,m)}var G={popover:{esc:!0,outside:!0,anchor:!0,scroll:!0,blur:!0},hovercard:{esc:!0,scroll:!0},transient:{},command:{esc:!0,outside:!0},dialog:{esc:!0},float:{esc:!0}},Yt={command:!0,dialog:!0,float:!0},T=[],ze=typeof HTMLElement<"u"&&typeof HTMLElement.prototype.showPopover=="function",Gt=!1,N=null,qt=null,Re=!1,Qt=0,pa='button:not([disabled]),[href],input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';function Zt(e,t){if(ua(),t.anchor&&N===t.anchor)return N=null,{el:e,kind:t.kind,open:!1,close(){},place(){}};T.find(m=>m.el===e)?.close("replaced"),t.group&&T.filter(m=>m.opts.group===t.group).forEach(m=>m.close("replaced"));let n=document.getElementById("fe")??document.body,a=!e.isConnected;a&&n.appendChild(e),e.dataset.layer=t.kind,t.role&&e.setAttribute("role",t.role),t.label&&e.setAttribute("aria-label",t.label),Yt[t.kind]&&e.setAttribute("aria-modal","true"),ze&&(e.setAttribute("popover","manual"),e.showPopover());let o=t.anchor??null;o?.setAttribute("aria-expanded","true"),o&&e.id&&o.setAttribute("aria-controls",e.id);let i=!0,f={el:e,kind:t.kind,opts:t,returnTo:document.activeElement,at:null,seq:0,get open(){return i},place:()=>Xt(e,t),close(m="api"){if(!i)return;i=!1,m!=="replaced"&&m!=="scroll"&&!(t.kind==="popover"&&t.place==="none")&&Ut(e);let g=T.indexOf(f);g>=0&&T.splice(g,1),o?.setAttribute("aria-expanded","false");let d=e.contains(document.activeElement);if(ze&&e.matches(":popover-open")&&e.hidePopover(),e.removeAttribute("popover"),delete e.dataset.layer,delete e.dataset.sheet,a&&e.remove(),(d||document.activeElement===document.body)&&f.returnTo!==document.body){let h=o??f.returnTo;h?.isConnected&&h.focus({preventScroll:!0})}t.onClose?.(m),Jt.forEach(h=>h())}};T.push(f),f.seq=++Qt,Xt(e,t),f.at=(o??t.origin)?.getBoundingClientRect()??null;let c=t.focus??(Yt[t.kind]?"first":"none");return c==="first"?e.querySelector(pa)?.focus({preventScroll:!0}):c instanceof HTMLElement&&c.focus({preventScroll:!0}),Jt.forEach(m=>m()),f}function Ne(e){if(ze){if(e.matches(":popover-open")){let t=Number(e.dataset.raised);if(!T.some(r=>r.seq>t)||e.contains(document.activeElement))return}e.dataset.raised=String(Qt),e.hasAttribute("popover")||e.setAttribute("popover","manual"),e.matches(":popover-open")&&e.hidePopover(),e.showPopover(),e.offsetWidth}}var fa=()=>!1;var Jt=[];var ga=["position","margin","inset","left","top","max-height","overflow-y","--from","--rise"];function Xt(e,t){let r=fa(e);if(r&&!("sheet"in e.dataset)&&ga.forEach(x=>e.style.removeProperty(x)),e.toggleAttribute("data-sheet",r),r)return;let n=t.place??(t.point?"point":t.anchor?"below":"none");if(n==="none"||t.anchor&&!t.anchor.isConnected)return;e.style.position="fixed",e.style.margin="0",e.style.inset="auto";let a=t.offset??4,o=8;e.style.maxHeight="",e.offsetHeight>innerHeight-o*2&&(e.style.maxHeight=`${innerHeight-o*2}px`,e.style.overflowY="auto");let i=e.offsetWidth,f=e.offsetHeight,c,m,g=!1,d;if(n==="point"&&t.point)c=d=t.point.x,m=t.point.y;else{let x=(t.anchor??e).getBoundingClientRect();if(d=n==="right"?x.right:(x.left+x.right)/2,n==="right")c=x.right+a,m=x.top;else{c=t.align==="end"?x.right-i:x.left;let y=x.bottom+a,S=x.top-a-f;m=n==="above"?S>=o?S:y:y+f<=innerHeight-o||S<o?y:S,g=m===S}}let h=Math.max(o,Math.min(c,innerWidth-i-o));e.style.left=`${h}px`,e.style.top=`${Math.max(o,Math.min(m,innerHeight-f-o))}px`,e.style.setProperty("--from",`${Math.round(Math.max(0,Math.min(d-h,i)))}px ${g?"100%":"0"}`),e.style.setProperty("--rise",g?"6px":"-6px")}var ha=[];function ua(){Gt||(Gt=!0,document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;T.filter(r=>r.kind==="hovercard").forEach(r=>r.close("esc"));let t=[...T].reverse().find(r=>G[r.kind].esc);!t||t.opts.keepOnEsc?.()||(e.preventDefault(),e.stopPropagation(),t.close("esc"))},!0),document.addEventListener("pointerdown",e=>{qt=e.target;let t=e.target,r=T[T.length-1];if(!r){ha.forEach(a=>{a.isOpen()&&!a.el.contains(t)&&a.close()});return}if(r.el.contains(t)){r.opts.role==="menu"&&r.opts.place==="point"&&(e.button===2||e.button===0&&e.ctrlKey)&&(r.close("replaced"),Re=!0);return}let n=r.opts.anchor;if(n?.contains(t)){G[r.kind].anchor&&(r.close("anchor"),N=n);return}N=null,G[r.kind].outside&&r.close("outside")},!0),document.addEventListener("contextmenu",e=>{Re&&(Re=!1,e.stopImmediatePropagation())},!0),document.addEventListener("click",e=>{N&&setTimeout(()=>{N=null});let t=T[T.length-1],r=t?.opts.backdrop;r&&e.target===r&&qt===r&&t.close("outside")},!0),document.addEventListener("keydown",()=>{N=null},!0),document.addEventListener("scroll",e=>{let t=e.target;for(let r of[...T]){if(!G[r.kind].scroll||r.el.contains(t))continue;let n=r.opts.anchor??r.opts.origin;if(n&&r.at){let a=n.getBoundingClientRect();if(Math.abs(a.top-r.at.top)<2&&Math.abs(a.left-r.at.left)<2)continue}r.close("scroll")}},!0),document.addEventListener("focusin",e=>{let t=e.target;for(let r of[...T])G[r.kind].blur&&!r.el.contains(t)&&!r.opts.anchor?.contains(t)&&!T.slice(T.indexOf(r)+1).some(n=>n.el.contains(t))&&r.close("blur")}))}function ce(e,t,r={}){let n=r.axis??"vertical",a=o=>{if(o.defaultPrevented||o.altKey||o.metaKey||o.ctrlKey||o.shiftKey)return;let i=o.target;if(i.isContentEditable||i.matches("textarea, select, input:not([type=checkbox], [type=radio], [type=button], [type=submit])"))return;let f=[...e.querySelectorAll(t)].filter(h=>!h.hasAttribute("disabled")&&h.offsetParent!==null);if(!f.length)return;let c=f.indexOf(document.activeElement),m=n!=="horizontal"&&o.key==="ArrowDown"||n!=="vertical"&&o.key==="ArrowRight",g=n!=="horizontal"&&o.key==="ArrowUp"||n!=="vertical"&&o.key==="ArrowLeft",d=-1;o.key==="Home"?d=0:o.key==="End"?d=f.length-1:m?d=c<0?0:c+1>=f.length?r.wrap===!1?c:0:c+1:g&&(d=c<=0?r.wrap===!1?0:f.length-1:c-1),!(d<0)&&(o.preventDefault(),o.stopPropagation(),f[d].focus(),r.onMove?.(f[d]))};return e.addEventListener("keydown",a),()=>e.removeEventListener("keydown",a)}var er=e=>e.font?` data-font="${v(e.font)}"`:"",tr=e=>e.querySelectorAll("[data-font]").forEach(t=>{t.style.fontFamily=t.dataset.font});function rr(e,t,r,n="md"){return`<div class="fe-seg"${e?` id="${e}"`:""}${n==="md"?"":n==="round"?" data-round":` data-size="${n}"`} role="radiogroup" aria-label="${v(r)}" title="${v(r)}">${t.map(a=>`<button type="button" role="radio" class="fe-seg-b${a.label?"":" ico"}" data-v="${v(a.value)}" aria-checked="false" tabindex="-1" title="${v(a.hint??a.label??a.value)}"${a.label?"":` aria-label="${v(a.hint??a.value)}"`}>${a.icon??""}${a.label?`<span>${v(a.label)}</span>`:""}</button>`).join("")}</div>`}var j=e=>e.dispatchEvent(new Event("change",{bubbles:!0}));function ma(e){let t=[...e.querySelectorAll(".fe-seg-b")],r="",n=()=>t.forEach(a=>{let o=a.dataset.v===r;a.classList.toggle("on",o),a.setAttribute("aria-checked",String(o)),a.tabIndex=o||!r&&a===t[0]?0:-1});Object.defineProperty(e,"value",{get:()=>r,set:a=>{r=String(a),n()}}),t.forEach(a=>a.addEventListener("click",()=>{r!==a.dataset.v&&(r=a.dataset.v,n(),j(e))})),ce(e,".fe-seg-b",{axis:"both",onMove:a=>a.click()}),n()}function va(e){let t=e.dataset.values.split(",").map(Number),r=e.dataset.unit??"",n=e.dataset.names?.split("|"),a=e.querySelector("input"),o=e.querySelector("output"),i=()=>{let f=t[Number(a.value)];o.textContent=n?.[Number(a.value)]??`${f}${r}`,n&&a.setAttribute("aria-valuetext",o.textContent),e.style.setProperty("--pct",`${Number(a.value)/(t.length-1)*100}%`)};Object.defineProperty(e,"value",{get:()=>String(t[Number(a.value)]),set:f=>{let c=Number(f),m=0;t.forEach((g,d)=>{Math.abs(g-c)<Math.abs(t[m]-c)&&(m=d)}),a.value=String(m),i()}}),a.addEventListener("input",()=>{i(),e.dispatchEvent(new Event("input",{bubbles:!0}))}),a.addEventListener("change",f=>{f.stopPropagation(),j(e)}),i()}var C=null,pe=null;function ba(e){let t=e.querySelector(".fe-dd-btn"),r=e.querySelector(".fe-dd-cur"),n=JSON.parse(e.dataset.opts||"[]"),a="",o=()=>{e.dataset.value=a;let c=n.find(m=>m.value===a);r.innerHTML=c?`${c.icon??""}<span${er(c)}>${v(c.label??c.value)}</span>`:a?`<span>${v(a)}</span>`:'<span class="fe-dd-none">None</span>',tr(r)};Object.defineProperty(e,"value",{get:()=>a,set:c=>{a=String(c),o()}}),e.setOptions=c=>{n=c,e.dataset.opts=JSON.stringify(c),o()};let i=null;function f(){pe?.(),C=document.createElement("div"),C.className="fe-dd-list";let c=s=>`<div role="option" class="row fe-dd-opt${s.value===a?" on":""}" data-v="${v(s.value)}" aria-selected="${s.value===a}">${s.icon??""}<span class="fe-dd-l"${er(s)}>${v(s.label??s.value)}</span>${s.hint?`<span class="fe-dd-h">${v(s.hint)}</span>`:""}</div>`,m=[...new Set(n.map(s=>s.group??""))];C.innerHTML=m.map(s=>{let b=n.filter(p=>(p.group??"")===s).map(c).join("");return s?`<div role="group" aria-label="${v(s)}"><div class="fe-dd-g" aria-hidden="true">${v(s)}</div>${b}</div>`:b}).join(""),tr(C),C.style.minWidth=`${t.getBoundingClientRect().width}px`;let g=Zt(C,{kind:"popover",anchor:t,align:"end",role:"listbox",group:"menu",onClose:()=>{i=null,C=null,pe=null}});if(!g.open)return;let d=[...C.querySelectorAll(".fe-dd-opt")],h=Math.max(0,d.findIndex(s=>s.dataset.v===a)),x=()=>{d.forEach((s,b)=>s.classList.toggle("kb",b===h)),d[h]?.scrollIntoView({block:"nearest"})};x();let y=s=>{let b=s!==a;a=s,o(),g.close("pick"),t.focus(),b&&j(e)};C.addEventListener("click",s=>{let b=s.target.closest(".fe-dd-opt");b&&y(b.dataset.v)}),C.addEventListener("mousemove",s=>{let b=s.target.closest(".fe-dd-opt");b&&(h=d.indexOf(b),x())});let S="",w=0;i=s=>{if(s.key==="ArrowDown"||s.key==="ArrowUp")h=(h+(s.key==="ArrowDown"?1:-1)+d.length)%d.length,x();else if(s.key==="Home"||s.key==="End")h=s.key==="Home"?0:d.length-1,x();else if(s.key==="Enter"||s.key===" "&&!(S&&Date.now()-w<700))d[h]&&y(d[h].dataset.v);else if(s.key==="Tab"){g.close("blur");return}else if(s.key.length===1&&!s.metaKey&&!s.ctrlKey){S=Date.now()-w>700?s.key.toLowerCase():S+s.key.toLowerCase(),w=Date.now();let b=d.findIndex(p=>(p.querySelector(".fe-dd-l")?.textContent??"").toLowerCase().startsWith(S));b>=0&&(h=b,x())}else return;s.preventDefault(),s.stopPropagation()},pe=()=>g.close("api")}t.addEventListener("click",()=>{t.getAttribute("aria-expanded")==="true"?pe?.():f()}),t.addEventListener("keydown",c=>{i?i(c):(c.key==="ArrowDown"||c.key==="ArrowUp")&&(c.preventDefault(),f())}),o()}function xa(e){let t=e.querySelector(".fe-chipin-in"),r=[],n=()=>{e.dataset.value=r.join(", "),e.querySelectorAll(".chip").forEach(o=>o.remove()),t.insertAdjacentHTML("beforebegin",r.map((o,i)=>`<span class="chip" data-fill data-mono><span>${v(o)}</span><button type="button" class="btn" data-icon data-size="xs" data-tone="danger" data-i="${i}" title="Remove ${v(o)}" aria-label="Remove ${v(o)}">${k.close}</button></span>`).join(""))},a=()=>{let o=t.value.split(e.hasAttribute("data-spaces")?/,/:/[,\s]+/).map(i=>i.trim()).filter(Boolean);t.value="",o.length&&(r=[...r,...o.filter(i=>!r.includes(i))],n(),j(e))};Object.defineProperty(e,"value",{get:()=>r.join(", "),set:o=>{r=String(o).split(",").map(i=>i.trim()).filter(Boolean),n()}}),t.addEventListener("keydown",o=>{o.key==="Enter"||o.key===","?(o.preventDefault(),a()):o.key==="Backspace"&&!t.value&&r.length&&(r.pop(),n(),j(e))}),t.addEventListener("blur",a),t.addEventListener("change",o=>o.stopPropagation()),e.addEventListener("click",o=>{let i=o.target.closest(".chip button");i?(r.splice(Number(i.dataset.i),1),n(),j(e),t.focus()):o.target===e&&t.focus()})}function nr(e=document){e.querySelectorAll(".fe-seg:not([data-up])").forEach(t=>{t.dataset.up="1",ma(t)}),e.querySelectorAll(".fe-sld:not([data-up])").forEach(t=>{t.dataset.up="1",va(t)}),e.querySelectorAll(".fe-dd:not([data-up])").forEach(t=>{t.dataset.up="1",ba(t)}),e.querySelectorAll(".fe-chipin:not([data-up])").forEach(t=>{t.dataset.up="1",xa(t)})}var or={words:"",matchCase:!1,wholeWord:!1,regex:!1,scope:"here",folder:"",where:"all",kinds:[],notKinds:[],changed:"",paths:[],notPaths:[],ignored:!1},ya={docs:{label:"Documents",ext:["md","mdx","markdown","txt","html","htm","pdf","docx","doc","rtf","pages"]},code:{label:"Code",ext:["ts","tsx","js","jsx","mjs","cjs","py","sh","zsh","bash","css","scss","go","rs","swift","kt","java","rb","c","h","cpp","sql","vue","svelte","lua","php"]},data:{label:"Data",ext:["json","jsonl","yaml","yml","toml","csv","tsv","xml","xlsx","numbers","env","ini","plist"]},images:{label:"Images",ext:["png","jpg","jpeg","gif","webp","svg","heic","avif","ico","bmp"]}};function wa(e){let t=e.wholeWord||void 0;if(e.regex)return e.words.trim()?[{text:e.words.trim(),regex:!0,word:t}]:[];let r=[];for(let n of e.words.matchAll(/(-?)(?:"([^"]+)"|\/((?:\\.|[^/\\\s])+)\/(?=\s|$)|(\S+))/g)){let a=n[1]==="-"||void 0;n[2]?r.push({text:n[2],word:t,not:a}):n[3]?r.push({text:n[3],regex:!0,word:t,not:a}):n[4]&&!/^["-]+$/.test(n[4])&&r.push({text:n[4].replace(/^"/,""),word:t,not:a})}return r}function ka(e,t=new Date){if(e==="today"){let a=new Date(t);return a.setHours(0,0,0,0),+a/1e3}let r=/^(\d+)([dwmy])$/.exec(e);if(r)return+t/1e3-Number(r[1])*{d:1,w:7,m:30,y:365}[r[2]]*86400;let n=Date.parse(e+"T00:00:00");return e&&!Number.isNaN(n)?n/1e3:null}var ar=e=>[...new Set(e.flatMap(t=>ya[t]?.ext??[t]))],ir=(e,t)=>({terms:wa(e),case:e.matchCase,where:e.where,roots:t,ext:ar(e.kinds),not_ext:ar(e.notKinds),since:ka(e.changed),path:e.paths,not_path:e.notPaths,ignored:e.ignored});var Ma={unavailable:"Notes helper not answering",notes_missing:"That file is not there any more; it may have been moved or deleted.",notes_conflict:"The file changed on disk since it was opened. Reload it, then try again.",notes_bad_reply:"The notes host and this page are different versions. Reload the extension and this page.",no_captures:"Open this page in bfb to add to it.",phone_refused:"Open bfb at its tailnet address to do this.",phone_folder:"Allow this folder on the Mac first: Settings, Editing.","read-failed":"The file could not be read.","write-failed":"The change could not be saved.","match-timeout":"The search took too long. Narrow it and try again."},Sa=e=>e&&typeof e=="object"&&typeof e.code=="string"?e.code:"",Ea=e=>e instanceof Error?e.message:typeof e=="string"?e:e?.message??"";function q(e,t=""){let r=Ma[Sa(e)];if(r)return r;let n=Ea(e).trim(),a=t?`${t} failed`:"That did not work";return n?`${a}: ${n}`:`${a}.`}var Ta="bfb-phone-url",La="bfb-phone-on",Ks=ae(La,!1),Ws=L(Ta);var sr=()=>/^https?:$/.test(location.protocol);var Bs=Oe("bfb-phone-checked-v1",0),Vs=10*6e4;function lr(e,t){let r=!1,n=o=>{r||(r=!0,o())};if(sr())return H.find(e).then(o=>n(()=>{t.found(o.files,o.names),t.end(o.end)}),o=>n(()=>t.fail(o.code??"unavailable",o.message))),()=>{r=!0};let a;try{a=chrome.runtime.connect({name:"bfb-find"})}catch(o){return t.fail("unavailable",String(o)),()=>{}}return a.onMessage.addListener(o=>{r||(o.t==="found"?t.found(o.files??[],o.names??[]):o.t==="end"?n(()=>t.end(o)):o.t==="error"?n(()=>t.fail(o.code??"failed",o.message??"")):o.t==="gone"&&n(()=>t.fail("unavailable",o.message??"")))}),a.onDisconnect.addListener(()=>n(()=>t.fail("unavailable",""))),a.postMessage({op:"find",q:e}),()=>{r=!0;try{a.disconnect()}catch{}}}function Ie(e,t){let r="",n=0;for(let[a,o]of t)a<n||(r+=v(e.slice(n,a))+`<mark>${v(e.slice(a,o))}</mark>`,n=o);return r+v(e.slice(n))}function dr(e,t){let r=e.toLowerCase();return r.length!==e.length?[]:t.map(n=>n.toLowerCase()).filter(n=>n&&r.includes(n)).map(n=>[r.indexOf(n),r.indexOf(n)+n.length]).sort((n,a)=>n[0]-a[0])}var fr=[...st,"html","htm"],$a=4*24*3600*1e3,Ca=250,Oa=30,cr=L("bfb-pop-find-v1",""),_e=e=>fr.includes(e.split(".").pop()?.toLowerCase()??""),Fe=e=>e.split("/").pop()??e,pr=(e,t)=>{let r=e.replace(/\/[^/]*$/,"");return t&&(r===t||r.startsWith(t+"/"))?"~"+r.slice(t.length):r};function Pa(e,t){let r=dr(e,t);return r.length===t.length?r:null}function Aa(e){let t=r=>(r.recent?2:0)+(r.at.length?1:0);return[...e].sort((r,n)=>t(n)-t(r)||n.mtime-r.mtime)}var gr=()=>`<section class="fe-pf"><form class="fe-pf-q" role="search"><input type="search" class="tb" data-size="lg" data-lead="search" placeholder="Find a doc" spellcheck="false" autocomplete="off" aria-label="Find a doc"></form>
    <div class="fe-pf-list" role="list"></div><p class="fe-pf-say" role="status"></p></section>`,hr=`.fe-pf{flex:none}
.fe-pf-q{margin:0}.fe-pf-q .tb{width:100%}
.fe-pf-list{display:flex;flex-direction:column;gap:var(--sp-1);max-height:min(300px,40vh);overflow-y:auto;margin-top:var(--sp-2)}
.fe-pf-list:empty{display:none}
.fe-pf-list .row{flex:none;border-radius:var(--r-md);padding:var(--sp-3) var(--sp-4);gap:var(--sp-4);text-decoration:none;color:inherit}
.fe-pf-say{font-size:var(--fs-sm);color:var(--dm);padding:var(--sp-2) var(--sp-4);margin:0}.fe-pf-say:empty{display:none}`;function ur(e){let t=e.querySelector(".fe-pf-q input"),r=e.querySelector(".fe-pf-list"),n=e.querySelector(".fe-pf-say"),a=Ce(""),o=()=>{let d=Date.now()-$a;return yt().filter(h=>h.ts>=d&&_e(h.path))};function i(d,h,x){r.innerHTML=Aa(d).slice(0,Oa).map(y=>{let S=y.line?`<span class="fe-srch-snip">${Ie(y.line.text,y.line.at)}</span>`:`<span class="fe-srch-dir">${v(pr(y.path,a))}</span>`;return`<a class="row fe-srch-hit fe-srch-file" role="listitem" href="${v(ye(it(y.path)))}" data-path="${v(y.path)}" title="${v(pr(y.path,a)+"/"+Fe(y.path))}">${Vt(y.path)}<span class="fe-srch-tx"><span class="fe-sl">${Ie(Fe(y.path),y.at)}</span>${S}</span></a>`}).join(""),n.textContent=x?"Searching":d.length?"":h?"No docs match":"No docs opened lately"}let f=null,c=0;function m(){let d=t.value.trim();cr.set(t.value),f?.(),f=null;let h=new Map,x=new Set(o().map(w=>w.path)),y=d.split(/\s+/).filter(Boolean);for(let w of o()){let s=y.length?Pa(Fe(w.path),y):[];s&&h.set(w.path,{path:w.path,mtime:w.ts/1e3,at:s,recent:!0})}if(!d||!a){i([...h.values()],d,!1);return}i([...h.values()],d,!0);let S=(w,s,b,p)=>{let M=h.get(w);h.set(w,{path:w,mtime:Math.max(s,M?.mtime??0),at:M?.at.length?M.at:b,line:M?.line??p,recent:x.has(w)})};f=lr(ir({...or,words:d,scope:"home",kinds:fr},[a]),{found(w,s){for(let b of s)_e(b.path)&&S(b.path,b.mtime,b.at);for(let b of w)if(_e(b.path)){let p=b.lines.find(M=>M.best)??b.lines[0];S(b.path,b.mtime,[],p&&{text:p.text.trim(),at:p.at})}i([...h.values()],d,!0)},end(){i([...h.values()],d,!1)},fail(){i([...h.values()],d,!1),h.size||(n.textContent="Search needs the bfb helper")}})}t.addEventListener("input",()=>{clearTimeout(c),c=window.setTimeout(m,Ca)}),e.querySelector(".fe-pf-q").addEventListener("submit",d=>{d.preventDefault(),r.querySelector("a")?.click()}),ce(r,"a",{wrap:!1}),r.addEventListener("click",d=>{let h=d.target.closest("a[data-path]");h&&(d.preventDefault(),chrome.tabs.create({url:h.href}))});let g=0;return t.addEventListener("input",()=>{t.value||(g=Date.now())}),t.value=cr.get(),m(),t.focus(),{idle:()=>!t.value&&Date.now()-g>150}}var mr=["off","auto","native","smart","invert"];var J={off:"Off",auto:"Auto",native:"Site",smart:"Smart",invert:"Invert"},vr={off:"Leave the site as it is",auto:"Pick the best way for each page",native:"Turn on the site's own dark theme",smart:"Rewrite the site's colours, keep pictures",invert:"Flip the whole page, flip pictures back"};var br={"lights-toggle":"Dark mode",mark:"Comment or pin",speak:"Speak into a form",panel:"This panel"};async function xr(){try{let e=await chrome.runtime.sendMessage({type:"bfb-site-keys"});return Object.keys(br).flatMap(t=>{let r=e?.keys?.find(n=>n.name===t);return r?[{id:t,label:br[t],keys:r.shortcut}]:[]})}catch{return[]}}var yr="bfb-marks-index-v1";async function wr(){let e=(await chrome.storage.local.get(yr))[yr]??{};return Object.entries(e).map(([t,r])=>({key:t,...r})).sort((t,r)=>r.updated-t.updated)}var Ha=350;function Da(e,t=[]){let r=e;if(!t.length){let i=r.match(/\s*\(((?:[⌘⇧⌥⌃]+)?(?:↵|↩|Enter|Esc|Space|Tab|[A-Za-z0-9,./[\]`]))\)\s*$/);i&&(t=[i[1].replace(/↵|Enter/,"\u21A9")],r=r.slice(0,i.index))}for(let i of t){let f=i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");r=r.replace(new RegExp(`\\s*\\((?:press\\s+)?${f}\\)`,"g"),"")}let n=r.indexOf(`
`);if(n>=0)return{title:r.slice(0,n).trim(),sub:r.slice(n+1).trim(),keys:t};let a=r.indexOf(" \xB7 ");if(a>=0)return{title:r.slice(0,a).trim(),sub:r.slice(a+3).trim(),keys:t};let o=r.indexOf(": ");return o>0&&r.slice(0,o).split(" ").length<=3?{title:r.slice(0,o).trim(),sub:r.slice(o+2).trim(),keys:t}:{title:r.trim(),sub:"",keys:t}}var kr=()=>[];function Mr(e){kr=e}var Ra=e=>e;var za=!0;function Sr(e){let t=document.createElement("div");t.id="fe-hint",t.setAttribute("role","tooltip"),e.appendChild(t);let r=null,n="",a=!1,o=0,i=0;function f(){clearTimeout(o),clearInterval(i),t.classList.remove("on"),r&&n&&!r.hasAttribute("title")&&r.setAttribute("title",n),r&&a&&r.removeAttribute("aria-label"),r=null,n="",a=!1}function c(){if(!r)return;let g=r.getBoundingClientRect(),d=t.getBoundingClientRect(),h=g.bottom+6;h+d.height>innerHeight-4&&(h=g.top-d.height-6);let x=r.closest(".fe-tab")||r.dataset.tip==="problem"?g.left:g.left+g.width/2-d.width/2,y=Math.min(Math.max(4,x),innerWidth-d.width-4);t.style.transform=`translate(${Math.round(y)}px, ${Math.round(h)}px)`}let m=g=>{if(!g||g===r||!e.contains(g))return;f();let d=g.getAttribute("title")?.trim();d&&(d===g.textContent?.trim()&&g.scrollWidth<=g.clientWidth||(r=g,n=d,g.removeAttribute("title"),g.hasAttribute("aria-label")||(g.setAttribute("aria-label",d),a=!0),o=window.setTimeout(()=>{if(r!==g||!za)return;let h=()=>!g.getClientRects().length;if(h()){f();return}if(i=window.setInterval(()=>{h()&&f()},200),g.dataset.tip==="problem"){let w=g.classList.contains("err"),s=d.split(`
`).map(b=>b.replace(/^Line \d+:\s*/,""));t.className=`rich problem ${w?"err":"warn"}`,t.innerHTML=`<span class="fe-hint-h"><b>${w?"Error":"Warning"}</b>${g.dataset.line?`<span class="fe-hint-ln">line ${v(g.dataset.line)}</span>`:""}</span>`+s.map(b=>`<span class="fe-hint-s">${v(b)}</span>`).join(""),Ne(t),t.classList.add("on"),c();return}let x=g.closest(".dl")?g.dataset.key:"",y=x?[x]:kr(g),S=g.matches('button, a, [role="button"]')?g.querySelector("svg"):null;if(y.length||S){let w=Da(d,y);y.length||(w.keys=w.keys.map(s=>Ra(s,g)).filter(Boolean)),t.className="rich",t.innerHTML=`<span class="fe-hint-h">${S?S.outerHTML:""}<b>${v(w.title)}</b></span>`+(w.sub?`<span class="fe-hint-s">${v(w.sub)}</span>`:"")+(w.keys.length?`<span class="fe-hint-k">${w.keys.map(s=>s.split(" ").map(b=>`<kbd>${v(b)}</kbd>`).join("")).join("<i>or</i>")}</span>`:"")}else t.className="",t.textContent=d;Ne(t),t.classList.add("on"),c()},Ha)))};e.addEventListener("pointerover",g=>{g.pointerType!=="touch"&&m(g.target.closest("[title]"))}),e.addEventListener("focusin",g=>{let d=g.target;d.matches('button[title]:not(.row),[role="button"][title],input[type=checkbox][title]')&&d.matches(":focus-visible")&&m(d)}),e.addEventListener("focusout",g=>{g.target===r&&f()}),e.addEventListener("pointerout",g=>{r&&!r.contains(g.relatedTarget)&&f()}),e.addEventListener("pointerdown",f,!0),e.addEventListener("scroll",f,!0),document.addEventListener("keydown",f,!0)}var Na=`<header class="bar fe-pp-top"><h3 class="sect" data-level="panel"><span class="fe-pp-host"></span></h3>
    <button type="button" class="btn" data-icon data-act="home" title="Home" aria-label="Home">${A(Y.home)}</button>
    <button type="button" class="btn" data-icon data-act="settings" title="Settings \xB7 Web pages" aria-label="Settings">${A(Y.gear)}</button>
    <button type="button" class="btn" data-icon data-act="close" title="Close" aria-label="Close">${k.close}</button></header>
  <div class="fe-pp-body"><div class="fe-pp-in">
    ${gr()}
    <section class="card fe-pp-lights">
      <h4 class="sect" data-level="group">${k.moon}Dark mode<span class="sect-acts"><button type="button" class="btn" data-size="sm" data-act="default"></button></span></h4>
      ${rr("fe-pp-mode",mr.map(e=>({value:e,label:J[e],hint:vr[e]})),"Dark mode for this site")}
      <p class="fe-pp-note" role="status"></p>
    </section>
    <section class="card fe-pp-form" hidden>
      <h4 class="sect" data-level="group">${k.edit}Form on this page<span class="sect-acts"><button type="button" class="btn" data-size="sm" data-act="speak" data-key-of-site="speak">${k.mic}Speak</button></span></h4>
    </section>
    <section class="card fe-pp-marks">
      <h4 class="sect" data-level="group">${k.comment}Marks<span class="badge fe-pp-n"></span><span class="sect-acts">
        <button type="button" class="btn" data-size="sm" data-act="comment" title="Comment \xB7 on the selected words" data-key-of-site="mark">${k.comment}Comment</button>
        <button type="button" class="btn" data-size="sm" data-act="pin" title="Pin \xB7 then click where it goes" data-key-of-site="mark">${k.pin}Pin</button>
        <button type="button" class="btn" data-size="sm" data-icon data-act="copy" title="Copy as Markdown" aria-label="Copy as Markdown">${k.copy}</button></span></h4>
      <div class="fe-pp-list" role="list"></div>
    </section>
    <section class="card fe-pp-keys" hidden>
      <h4 class="sect" data-level="group">${k.keyboard}Keys<span class="sect-acts"><button type="button" class="btn" data-size="sm" data-icon data-act="keys" title="Change keys \xB7 in Chrome" aria-label="Change keys in Chrome">${k.edit}</button></span></h4>
      <div class="fe-pp-list"></div>
    </section>
    <section class="card fe-pp-pages">
      <button type="button" class="sect" data-level="group" data-act="pages" aria-expanded="false">${Bt}Marked pages<span class="badge"></span></button>
      <div class="fe-pp-list" hidden></div>
    </section>
  </div></div>`,Er=`#fe.fe-pp{display:flex;flex-direction:column;overflow:hidden}
#fe.fe-pp>.fe-pp-top{flex:none;padding:var(--sp-3) var(--sp-3) var(--sp-3) var(--sp-6)}
.fe-pp-top .sect{flex:1;min-width:0}
.fe-pp-host{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-pp-body{flex:1;min-height:0;overflow-y:auto}
.fe-pp-in{display:flex;flex-direction:column;gap:var(--sp-4);padding:var(--sp-2) var(--sp-4) var(--sp-4)}
.fe-pp-in>.card{flex:none;padding:var(--sp-4) var(--sp-5)}
.fe-pp-in>[hidden]{display:none}
.fe-pp-body .sect{display:flex;align-items:center;gap:var(--sp-3);min-height:var(--ctl-sm);margin:0}
.fe-pp-body .sect-acts{display:flex;gap:var(--sp-1);margin-left:auto}
.fe-pp-body .sect-acts .btn{letter-spacing:0;text-transform:none}
.fe-pp-body .fe-seg{display:flex;margin-top:var(--sp-3)}
.fe-pp-body .fe-seg-b{flex:1}
.fe-pp-note{margin:var(--sp-3) 0 0;font-size:var(--fs-sm);color:var(--dm)}
.fe-pp-note:empty{display:none}
.fe-pp-pages>.sect{width:100%;padding:0;border:0;background:none;text-align:left;cursor:pointer}
.fe-pp-list{display:flex;flex-direction:column;margin:var(--sp-2) calc(var(--sp-3) * -1) 0}
.fe-pp-list:empty,.fe-pp-list[hidden]{display:none}
.fe-pp-list .row{width:100%;padding:var(--sp-2) var(--sp-3);border:0;font:inherit;font-size:var(--row-fs);text-align:left;cursor:pointer}
.fe-pp-list .row:not(:hover,:focus-visible){background:none}
.fe-pp-list .row>svg{flex:none;color:var(--ac)}
.fe-pp-tx{flex:1;min-width:0;display:flex;flex-direction:column}
.fe-pp-tx>*{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.fe-pp-tx b{font-weight:500;color:var(--tx)}
.fe-pp-tx span{font-size:var(--fs-sm);color:var(--dm)}
.fe-pp-tx .gone{color:var(--tone-warn)}
.fe-pp-mark{display:flex;align-items:center}
.fe-pp-mark .btn{opacity:0}
.fe-pp-mark:is(:hover,:focus-within) .btn{opacity:1}
.fe-pp-k{color:var(--dm);font-size:var(--fs-sm)}
.fe-pp-keys .row[data-lit]{background:var(--on)}`,Ia=e=>{let t=e.kind==="pin"?"Pin":"Comment";return`<div class="fe-pp-mark" role="listitem"><button type="button" class="row" data-show="${v(e.id)}" title="${v(e.note||e.quote||t)}">${e.kind==="pin"?k.pin:k.comment}<span class="fe-pp-tx"><b>${v(e.note||t)}</b>${e.found?e.quote?`<span>${v(e.quote)}</span>`:"":'<span class="gone">Words gone</span>'}</span></button>
    <button type="button" class="btn" data-icon data-size="sm" data-tone="danger" data-delete="${v(e.id)}" title="Delete" aria-label="Delete">${k.trash}</button></div>`},_a=e=>`<a class="row" href="${v(e.key)}" target="_blank" rel="noopener" title="${v(e.key)}"><span class="fe-pp-tx"><b>${v(e.title)}</b><span>${v(new URL(e.key).hostname)}</span></span><span class="badge">${e.count}</span></a>`,Fa={"lights-toggle":k.moon,mark:k.comment,speak:k.mic,panel:k.keyboard},ja=(e,t)=>e==="lights-toggle"?J[t.applied]:e==="speak"?t.fields?`${t.fields} field${t.fields===1?"":"s"}`:"No form":"",Ka=e=>`<button type="button" class="row" data-do="${e.id}">${Fa[e.id]}<span class="fe-pp-tx"><b>${v(e.label)}</b></span><span class="fe-pp-k" data-now></span>${e.keys?`<span class="fe-hc-how">${[...e.keys].map(t=>`<kbd>${v(t)}</kbd>`).join("")}</span>`:'<span class="fe-pp-k">Not set</span>'}</button>`;function Tr(e,t,r){e.classList.add("fe-pp"),e.innerHTML=Na,nr(e);let n=p=>e.querySelector(p),a=n("#fe-pp-mode"),o=null,i=[];new ResizeObserver(()=>r({k:"size",h:n(".fe-pp-top").offsetHeight+n(".fe-pp-in").offsetHeight})).observe(n(".fe-pp-in")),Mr(p=>{if(p.dataset.act==="close")return["Esc"];let M=i.find(D=>D.id===p.dataset.keyOfSite)?.keys;return M?[M]:[]});let f=p=>{o=p,t(p.dark);let M=n(".fe-pp-host");M.textContent=M.title=p.host,a.value=p.mode;let D=n('[data-act="default"]');D.innerHTML=p.fromDefault?`${k.check}Every site`:"Use everywhere",D.title=p.fromDefault?"The default for sites you have not set":`${J[p.mode]} \xB7 for sites you have not set`,D.disabled=p.fromDefault,n(".fe-pp-note").textContent=p.note||(p.mode==="auto"&&p.applied!=="off"?J[p.applied]:""),n(".fe-pp-form").hidden=!p.fields,n('[data-act="speak"]').title=`Speak \xB7 into ${p.fields} field${p.fields===1?"":"s"}`,n(".fe-pp-n").textContent=p.marks.length?String(p.marks.length):"",n('[data-act="copy"]').disabled=!p.marks.length,n(".fe-pp-marks .fe-pp-list").innerHTML=p.marks.map(Ia).join(""),c(),x()},c=()=>e.querySelectorAll(".fe-pp-keys [data-do]").forEach(p=>{o&&(p.querySelector("[data-now]").textContent=ja(p.dataset.do,o))}),m=p=>{let M=e.querySelector(`.fe-pp-keys [data-do="${p}"]`);M?.setAttribute("data-lit",""),setTimeout(()=>M?.removeAttribute("data-lit"),700)},g=()=>{xr().then(p=>{i=p,n(".fe-pp-keys").hidden=!p.length,n(".fe-pp-keys .fe-pp-list").innerHTML=p.map(Ka).join(""),c()})},d=n(".fe-pp-pages>.sect"),h=n(".fe-pp-pages>.fe-pp-list"),x=async()=>{let p=await wr();n(".fe-pp-pages").hidden=!p.length,d.querySelector(".badge").textContent=String(p.length),h.innerHTML=p.map(_a).join("")};g(),addEventListener("focus",g),chrome.storage.onChanged.addListener(()=>void x());let y=(p,M={})=>void chrome.runtime.sendMessage({type:p,...M}).catch(()=>{}),S=p=>{p==="home"?y("bfb-open-home"):p==="settings"?y("bfb-open-settings",{tab:"web"}):p==="keys"?y("bfb-open-shortcuts"):p==="pages"?(h.hidden=!h.hidden,d.setAttribute("aria-expanded",String(!h.hidden))):r({k:p})},w={"lights-toggle":"lights",mark:"mark",speak:"speak",panel:"close"};a.addEventListener("change",()=>{a.value!==o?.mode&&r({k:"mode",mode:a.value})}),e.addEventListener("click",p=>{let M=p.target.closest("[data-act],[data-show],[data-delete],[data-do]");if(!M)return;let{act:D,show:We,delete:Be,do:Ve}=M.dataset;We?r({k:"show",id:We}):Be?r({k:"delete",id:Be}):S(Ve?w[Ve]:D)});let s=ur(e);return addEventListener("keyup",p=>{p.key==="Escape"&&s.idle()&&r({k:"close"})}),p=>{p.k==="state"?f(p.state):p.k==="pressed"?m(p.id):B(p.text).then(M=>b(M?"Copied":"Could not copy"))};function b(p){let M=n('[data-act="copy"]');M.toggleAttribute("data-done",p==="Copied"),M.innerHTML=p==="Copied"?k.check:k.copy,M.title=p,setTimeout(()=>{M.removeAttribute("data-done"),M.innerHTML=k.copy,M.title="Copy as Markdown"},1500)}}var Lr="bfb-panel:";var $r="bfb-say:";var Cr=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`;var Wa=["audio/webm;codecs=opus","audio/mp4","audio/ogg;codecs=opus"];var Ba=e=>new Promise((t,r)=>{let n=new FileReader;n.onload=()=>t(String(n.result).split(",")[1]??""),n.onerror=()=>r(n.error),n.readAsDataURL(e)}),O=class extends Error{constructor(r,n=""){super(n||r);this.code=r}},Va=e=>new O(e?.name||"Error",e?.message),Or=async()=>(await navigator.mediaDevices.enumerateDevices()).filter(e=>e.kind==="audioinput"&&e.label).map(e=>({id:e.deviceId,name:e.label}));function Ua(e,t){let r=new AudioContext,n=r.createAnalyser();r.createMediaStreamSource(e).connect(n),r.resume().catch(()=>{});let a=new Float32Array(n.fftSize),o=setInterval(()=>{r.state==="running"&&(n.getFloatTimeDomainData(a),t(Math.min(1,a.reduce((i,f)=>Math.max(i,Math.abs(f)),0))))},100);return()=>{clearInterval(o),r.close().catch(()=>{})}}function fe(){let e=null;return{list:Or,async start(t,r){if(e)throw new O("Busy");let n;try{n=await navigator.mediaDevices.getUserMedia({audio:t?{deviceId:{ideal:t}}:!0})}catch(c){throw Va(c)}let a=n.getAudioTracks()[0],o=[],i=new MediaRecorder(n,{mimeType:Wa.find(c=>MediaRecorder.isTypeSupported(c)),audioBitsPerSecond:96e3});i.ondataavailable=c=>{c.data.size&&o.push(c.data)};let f=new Promise(c=>{i.onstart=()=>c()});return i.start(1e3),await f,e={rec:i,stream:n,parts:o,from:performance.now(),mic:a.label,quiet:Ua(n,r.level)},a.onended=()=>r.ended(),{mic:a.label,mics:await Or()}},async stop(){let t=e;if(e=null,!t)throw new O("NotRecording");let r=(performance.now()-t.from)/1e3;t.rec.state!=="inactive"&&await new Promise(a=>{t.rec.onstop=()=>a(),t.rec.stop()}),t.quiet(),t.stream.getTracks().forEach(a=>a.stop());let n=new Blob(t.parts,{type:t.rec.mimeType});return{base64:await Ba(n),mime:t.rec.mimeType,bytes:n.size,seconds:r,mic:t.mic}}}}var Ya=5e3,Ga=()=>{let e;return{put:t=>new Promise(r=>{e=document.createElement("iframe"),e.src=t,e.allow="microphone; autoplay",e.className="fe-recorder",e.tabIndex=-1,e.setAttribute("aria-hidden","true"),e.onload=()=>r(),document.body.append(e)}),away:()=>e.remove()}},qa=()=>({async put(e){await chrome.offscreen.closeDocument().catch(()=>{}),await chrome.offscreen.createDocument({url:e,reasons:["USER_MEDIA"],justification:"Hear what you say to fill in a form"})},away:()=>void chrome.offscreen.closeDocument().catch(()=>{})}),Pr=()=>Hr(Ga());function Ar(){let e=Hr(qa());return{...e,start:(t,r)=>e.start(t,r).catch(n=>{throw n.code==="NotAllowedError"?new O("NoAsk"):n})}}function Hr(e){let t=null,r=0,n=null,a=new Map,o=()=>n??=new Promise((f,c)=>{let m=crypto.randomUUID(),g=()=>{clearTimeout(d),n=null,e.away(),c(new O("NoRecorder","the recorder did not open"))},d=setTimeout(g,Ya);e.put(`${chrome.runtime.getURL("recorder.html")}#${m}`).then(()=>{let h=chrome.runtime.connect({name:`bfb-recorder:${m}`});h.onMessage.addListener(x=>{if(x.ready){clearTimeout(d),f(h);return}if(x.level!==void 0){t?.level(x.level);return}if(x.ended){t?.ended();return}let y=a.get(x.n);a.delete(x.n),x.code?y?.no(new O(x.code,x.message)):y?.ok(x.value)}),h.onDisconnect.addListener(()=>{n=null,e.away();for(let x of a.values())x.no(new O("NoRecorder","the recorder closed"));a.clear()})}).catch(g)}),i=async f=>{let c=await o(),m=++r;return new Promise((g,d)=>{a.set(m,{ok:h=>g(h),no:d}),c.postMessage({n:m,...f})})};return{list:()=>i({ask:"list"}),start:(f,c)=>(t=c,i({ask:"start",device:f})),stop:()=>i({ask:"stop"}).finally(()=>{t=null})}}var ge={hear:H.hear,warm:H.hearWarm,fill:H.hearForm};var Ja=L("bfb-dp-mic-v1",""),Xa={NotAllowedError:"Microphone blocked. Allow it when Chrome asks, and for Chrome in macOS Settings, Privacy, Microphone.",NoAsk:"This site blocks the microphone. Press Talk in bfb once to allow it.",NotFoundError:"No microphone found.",Busy:"Already recording on this page.",NotReadableError:"The microphone is in use by another app."},Dr=(e,t="Recording")=>Xa[e?.code??""]??q(e,t),Qa,Za=()=>Qa??=location.protocol==="file:"?Pr():navigator.mediaDevices&&"MediaRecorder"in window?fe():null,he=null;function Rr(e,{mic:t=Za(),ears:r=ge,form:n=!1}={}){he?.cancel();let a=!1,o=!1,i=!1,f=0,c=()=>{he===g&&(he=null),e.state("off")},m=async()=>{i=!1,e.state("writing");try{let d=await t.stop();if(a)return;let h=await r.hear(d.base64,d.mime);if(a)return;c(),h?e.words(h):e.failed("Nothing heard")}catch(d){a||(c(),e.failed(Dr(d,"Listening")))}},g={stop(){i?m():o=!0},cancel(){a||(a=!0,i&&(i=!1,t?.stop().catch(()=>{})),c())}};return he=g,t?(e.state("starting"),r.warm(n).catch(()=>{}),t.start(Ja.get(),{level:d=>{i&&e.level(d,(performance.now()-f)/1e3)},ended:()=>{i&&m()}}).then(()=>{if(a){t.stop().catch(()=>{});return}i=!0,f=performance.now(),e.state("listening"),o&&m()},d=>{a||(c(),e.failed(Dr(d,"Listening")))}),g):(c(),e.failed("This page cannot use a microphone."),g)}var eo={undo:{icon:k.reset,label:"Undo"},keep:{icon:k.notes,label:"Keep words",tip:"Add your words to the notes"},copy:{icon:k.copy,label:"Copy words"},again:{icon:k.mic,label:"Speak"},stop:{icon:k.stop,label:"Stop"},close:{icon:k.close,label:"Close",bare:!0}},zr=e=>{let{icon:t,label:r,tip:n,bare:a}=eo[e];return`<button type="button" class="btn"${a?" data-icon":""} data-size="sm" data-said="${e}"${a||n?` title="${n??r}"`:""}${a?` aria-label="${r}"`:""}>${t}${a?"":r}</button>`},je=(e,t=[])=>`<p class="fe-dp-said-head"><strong role="status">${v(e)}</strong>${[...t,"close"].map(zr).join("")}</p>`,Nr=(e,t)=>{B(t).then(r=>{e.lastChild.textContent=r?"Copied":"Could not copy"})},Ir=e=>e?`<q class="fe-dp-said-words">${v(e)}</q>`:"",Ke=e=>e.length?`<ul class="fe-dp-said-list">${e.map(t=>`<li><button type="button" class="row" data-go="${v(t.id)}"><span class="fe-dp-said-item">${v(t.item)}</span><span class="fe-dp-said-now">${t.was?`<s>${v(t.was)}</s> `:""}${t.quoted?`<q>${v(t.now)}</q>`:v(t.now)}</span></button></li>`).join("")}</ul>`:"";function _r(e,t,r,n){e.innerHTML=`<p class="fe-dp-said-head"><strong role="status">Listening</strong><span class="fe-talk-live" aria-hidden="true"><i></i></span><span class="fe-dp-said-time"></span>${r.map(zr).join("")}</p>`;let a=e.querySelector(".fe-talk-live"),o=e.querySelector(".fe-dp-said-time");return Rr({state:i=>{i==="writing"&&(e.innerHTML=je("Writing it down")),t.state(i)},level:(i,f)=>{a.style.setProperty("--lv",String(Math.sqrt(i))),o.textContent=Cr(f)},words:t.words,failed:t.failed},{form:!0,...n})}function to(){let e=document.featurePolicy;return e&&!e.allowsFeature("microphone")?Ar():fe()}function Fr(e){let{fe:t,dress:r}=ie('<section class="fe-dp-said" aria-label="Speak into this form"></section>',"html[data-bfb]{background:var(--card)}.fe-dp-said{margin:0;padding:var(--sp-4) var(--sp-5)}"),n=t.querySelector(".fe-dp-said"),a=s=>{try{e.postMessage(s)}catch{}},o=null,i=null,f=!1,c=0,m="",g="";new ResizeObserver(()=>a({k:"size",h:Math.ceil(n.getBoundingClientRect().height)})).observe(n);let d=(s,b=[],p="",M=m)=>{n.innerHTML=je(s,b)+p+Ir(M)},h=s=>{f=!1,d(s,m?["copy","again"]:["again"])},x=()=>{c++,m=g="",i=_r(n,{state:s=>{f=s==="starting"||s==="writing",s==="off"&&(i=null)},words:s=>{m=s,f=!0,d("Filling in"),a({k:"read",n:++c})},failed:h},["stop","close"],{mic:o??=to()})},y=()=>{i?i.stop():f||x()},S=()=>{c++,i?.cancel(),a({k:"close"})},w=s=>{if(s.k==="dark")r(s.dark);else if(s.k==="toggle")y();else if(s.k==="undone")s.rows.length?d(`Undone, ${s.rows.length} edited since`,["again"],Ke(s.rows),""):d("Undone",["again"],"","");else{if(s.n!==c)return;if(s.k==="fields"){if(!s.fields.length){h("No form here");return}ge.fill(s.fields,m).then(b=>{s.n===c&&(g=b.left,a({k:"fill",n:c,fills:b.fills}))},b=>{s.n===c&&h(q(b,"Filling in"))})}else if(s.k==="filled"){f=!1;let b=s.rows.length,p=b?g:m;m=p,d(b?`${b} filled in`:"Nothing to fill in",[...b?["undo"]:[],...p?["copy"]:[],"again"],Ke(s.rows)+(b&&p?'<p class="fe-said-spare">No field for</p>':""),p)}}};return n.addEventListener("click",s=>{let b=s.target.closest("button"),p=b?.dataset.said;p==="close"?S():p==="stop"||p==="again"?y():p==="undo"?a({k:"undo"}):p==="copy"?Nr(b,m):b&&"go"in b.dataset&&a({k:"go",id:b.dataset.go})}),addEventListener("keyup",s=>{s.key==="Escape"&&S()}),e.onDisconnect.addListener(()=>{c++,i?.cancel()}),w}var ro={[$r]:Fr,[Lr]:e=>{let{fe:t,dress:r}=ie("",Er+hr),n=Tr(t,r,a=>{try{e.postMessage(a)}catch{}});return Sr(t),n}},jr=location.hash.slice(1),no=Ye().catch(()=>{});chrome.runtime.onConnect.addListener(e=>{let t=Object.entries(ro).find(([n])=>jr&&e.name===n+jr)?.[1];if(!t||e.sender?.id!==chrome.runtime.id)return;let r=no.then(()=>t(e));e.onMessage.addListener(n=>void r.then(a=>a(n)))});})();
