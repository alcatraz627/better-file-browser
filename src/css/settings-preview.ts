// Settings' live preview: the small bfb windows.
// One part of the stylesheet; styles.ts joins the parts in order, and order decides which rule wins.

export const SETTINGS_PREVIEW_CSS = `/* Settings' live preview: a bfb window in blocks over the open page of Look, Browse or Reading.
   It sits below the header buttons, and the open page moves down to make room. */
#fe-set-pv{container:pv/inline-size;position:absolute;top:calc(var(--sp-9) + var(--sp-8));left:216px;right:var(--sp-4);z-index:2;height:var(--pv-h);transition:height var(--t-base) var(--ease),opacity var(--t-base) var(--ease)}
#fe-set-pv[hidden],.fe-dlg-box.searching>#fe-set-pv,.fe-pv-eye[hidden]{display:none}
#fe-set-pv[data-folded]{height:0;opacity:0;pointer-events:none}
.fe-dlg-box>.fe-dlg-pane{transition:margin-top var(--t-base) var(--ease)}
.fe-dlg-box[data-pv]:not(.searching)>.fe-dlg-pane{margin-top:calc(var(--sp-9) + var(--sp-8) + var(--pv-h) + var(--sp-4))}
/* Two or three small windows of about 15:13, centred; the third steps out where there is no room. */
.fe-pv-set{height:100%;display:flex;justify-content:center;gap:var(--sp-5);padding:var(--sp-1) 0}
@container pv (max-width:720px){.fe-pv-box:nth-child(3){display:none}}
.fe-pv-box{position:relative;isolation:isolate;flex:none;height:100%;aspect-ratio:15/13;display:flex;flex-direction:column;border-radius:var(--r-md);overflow:hidden;box-shadow:var(--sheet-sh);transition:opacity var(--t-base) var(--ease),box-shadow var(--t-base) var(--ease)}
.fe-pv-box .fe-pv-sky{position:absolute;inset:0;z-index:-1;width:auto;height:auto;border-radius:0}
#fe-set-pv[data-focus="browse"] .fe-pv-box:not([data-part="browse"]),#fe-set-pv[data-focus="reading"] .fe-pv-box:not([data-part="reading"]){opacity:var(--pv-dim)}
#fe-set-pv[data-focus="browse"] .fe-pv-box[data-part="browse"],#fe-set-pv[data-focus="reading"] .fe-pv-box[data-part="reading"]{box-shadow:var(--sheet-sh),0 0 0 2px color-mix(in srgb,var(--ac) 55%,transparent)}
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
.fe-pv-box .pv-side{flex:none;width:24%;display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-3) var(--sp-2);border-radius:var(--r-sm);background:var(--side)}
.pv-side .pv-rail{width:70%;height:var(--sp-3);background:var(--ac);opacity:.55}
.pv-side .pv-ln{height:var(--sp-2);background:var(--tx);opacity:.18}
.pv-side .pv-ln:nth-child(odd){width:72%}
.fe-pv-box .pv-main{flex:1;min-width:0;display:flex;flex-direction:column;gap:var(--sp-2);padding:var(--sp-2);border-radius:var(--r-sm);background:var(--glass);overflow:hidden}
.fe-pv-box .pv-bar{flex:none;display:flex;align-items:center;gap:var(--sp-1)}
.pv-bar i{width:var(--sp-4);height:var(--sp-4);background:var(--tx);opacity:.16}
.pv-bar b{margin-left:auto;width:32%;height:var(--sp-4);background:var(--tx);opacity:.08}
.fe-pv-box .pv-stage{position:relative;flex:1;min-height:0;display:flex;gap:var(--sp-2)}
/* The folder: real file icons, then name, kind and size. */
.fe-pv-box .fe-pv-list{flex:1;min-width:0;display:flex;flex-direction:column;gap:var(--sp-1);overflow:hidden}
.fe-pv-box .fe-pv-row{flex:none;display:flex;align-items:center;gap:var(--sp-2);height:var(--sp-5);padding:0 var(--sp-1)}
.fe-pv-row:nth-child(2){background:color-mix(in srgb,var(--ac) 16%,transparent)}
.fe-pv-row svg{width:var(--sp-4);height:var(--sp-4)}
.fe-pv-row span{width:calc(var(--w) * 42%);height:var(--sp-2);background:var(--tx);opacity:.45}
.fe-pv-row u{margin-left:auto;width:12%;height:var(--sp-1);background:var(--tx);opacity:.2}
.fe-pv-row s{width:calc(var(--s) * 14% + 4%);height:var(--sp-1);background:var(--tx);opacity:.25}
.fe-pv-list:is([data-density="4"],[data-density="5"]) .fe-pv-row{height:var(--sp-4)}
/* Detail 1 and 2 draw the folder as tiles. */
.fe-pv-box .fe-pv-list:is([data-density="1"],[data-density="2"]){display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-content:start;gap:var(--sp-2)}
.fe-pv-list:is([data-density="1"],[data-density="2"]) .fe-pv-row{flex-direction:column;height:auto;gap:var(--sp-1);padding:var(--sp-1)}
.fe-pv-list:is([data-density="1"],[data-density="2"]) .fe-pv-row svg{width:var(--sp-7);height:var(--sp-7)}
.fe-pv-list:is([data-density="1"],[data-density="2"]) .fe-pv-row span{width:70%}
.fe-pv-list:is([data-density="1"],[data-density="2"]) .fe-pv-row :is(u,s){display:none}
.fe-pv-box .fe-pv-peek{display:flex;flex-direction:column;gap:var(--sp-1);padding:var(--sp-2);border-radius:var(--r-sm);background:var(--raise);box-shadow:var(--lift)}
.fe-pv-peek[data-place="modal"]{position:absolute;inset:14% 10%}
.fe-pv-peek[data-place="side"]{flex:none;width:40%}
.fe-pv-box .fe-pv-peek[hidden]{display:none}
.fe-pv-peek i{height:var(--sp-1);background:var(--tx);opacity:.25}
.fe-pv-peek i:first-child{width:55%;height:var(--sp-3);opacity:.45}
.fe-pv-peek i:nth-child(2){flex:1;background:linear-gradient(135deg,var(--nc-teal),var(--nc-blue));opacity:.5}
.fe-pv-peek i:last-child{width:70%}
/* The page: a heading, tags, lines, a list, a quote, code, a table or a picture, and its contents beside it. */
.fe-pv-box .fe-pv-page{flex:1;min-height:0;display:flex;gap:var(--sp-2);overflow:hidden}
.fe-pv-box .fe-pv-doc{flex:1;min-width:0;margin:0 auto;display:flex;flex-direction:column;gap:calc(var(--pv-lh) * var(--sp-2));overflow:hidden}
.fe-pv-page[data-col="xl"] .fe-pv-doc{max-width:88%}.fe-pv-page[data-col="lg"] .fe-pv-doc{max-width:72%}.fe-pv-page[data-col="md"] .fe-pv-doc{max-width:56%}
.fe-pv-doc>i{flex:none}
.fe-pv-doc .d-p{width:calc(var(--w) * 100%);height:var(--sp-2);background:var(--tx);opacity:.32}
.fe-pv-doc .d-h1{width:calc(var(--w) * 100%);height:var(--sp-4);background:var(--tx);opacity:.72}
.fe-pv-doc .d-h2{width:calc(var(--w) * 100%);height:var(--sp-3);margin-top:var(--sp-1);background:var(--tx);opacity:.56}
.fe-pv-box .d-tags,.fe-pv-box .d-li{display:flex;align-items:center;gap:var(--sp-1)}
.d-tags b{width:16%;height:var(--sp-2);border-radius:var(--r-full);opacity:.65}
.d-tags b:nth-child(1){background:var(--nc-blue)}.d-tags b:nth-child(2){background:var(--nc-green)}.d-tags b:nth-child(3){background:var(--nc-pink)}
.d-li b{flex:none;width:var(--sp-1);height:var(--sp-1);border-radius:50%;background:var(--ac)}
.d-li .d-p{width:calc(var(--w) * 90%)}
.fe-pv-box .d-quote{display:flex;flex-direction:column;gap:var(--sp-1);padding-left:var(--sp-2);box-shadow:inset 2px 0 0 var(--ac)}
.fe-pv-box .d-call{height:var(--sp-6);background:color-mix(in srgb,var(--nc-yellow) 18%,transparent);box-shadow:inset 2px 0 0 var(--nc-yellow)}
.fe-pv-box .d-img{height:24%;background:linear-gradient(135deg,var(--nc-teal),var(--nc-purple));opacity:.55}
.fe-pv-box .d-code{display:flex;flex-direction:column;gap:var(--sp-1);padding:var(--sp-2);background:rgb(var(--ink) / .1)}
.fe-pv-box .d-table{display:grid;grid-template-columns:2fr 1fr 1fr;gap:calc(var(--sp-1) / 2);overflow:hidden;background:rgb(var(--ink) / .14)}
.d-table b{height:var(--sp-3);border-radius:0;background:var(--glass)}
.d-table b:nth-child(-n+3){background:color-mix(in srgb,var(--tx) 14%,var(--glass))}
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
.fe-pv-next{position:absolute;right:0;bottom:var(--sp-1);z-index:1}
#fe-set-pv[data-folded] .fe-pv-next{display:none}
.fe-dlg-ph{position:sticky;top:0;z-index:3;margin:0 -24px;padding:22px 96px 18px var(--sp-8)}
`;
