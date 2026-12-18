// Settings' live preview: the small bfb windows.
// One part of the stylesheet; styles.ts joins the parts in order, and order decides which rule wins.

export const SETTINGS_PREVIEW_CSS = `/* Settings' live preview: four bfb windows in blocks over the open page of Look, Browse or Reading.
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
`;
