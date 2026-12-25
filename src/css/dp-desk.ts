// A decision page on a phone (dp-desk.ts). Nothing here applies until the page
// says it is a desk, so a big screen never sees it.
// One part of the stylesheet; styles.ts joins the parts in order, and order decides which rule wins.

export const DP_DESK_CSS = `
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
/* Over http the title and its "…" say all the top bar did. Its buttons stay in place for the "…" to press. */
#fe.fe-dp-web:has(#fe-dp[data-desk="home"])>#fe-bar{position:absolute;inset:0 0 auto;visibility:hidden}
.fe-ctx[data-hand]{--row-h:44px;font-size:calc(var(--fs-lg) * 1.2)}
`;
