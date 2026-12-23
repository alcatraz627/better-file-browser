// The window itself: a soft sky with one pane of tinted glass on it. The
// sidebar, the tabs and the foot lie on the sky, and the pane between them
// holds only the work. Then the states that set one row, button or chip apart
// from the rest. Parts' own looks are in styles.ts and styles-ui.ts; this comes
// after both.
import { SKY_CSS } from './sky';

export const SHELL_CSS = SKY_CSS + `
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
`;
