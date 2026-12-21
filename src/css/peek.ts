// The kept preview: a file in a window that floats over the page without blocking it.
// One part of the stylesheet; styles.ts joins the parts in order, and order decides which rule wins.

export const PEEK_CSS = `/* Each window carries its place in the stack in --peek-n, which src/peek-window.ts raises on a press. */
.fe-peek{position:fixed;z-index:calc(var(--z-overlay) + var(--peek-n,0));display:flex;flex-direction:column}
.fe-peek-head{display:flex;flex:none;align-items:center;gap:var(--sp-2);padding:var(--sp-2) var(--sp-2) var(--sp-2) var(--sp-4);border-bottom:1px solid var(--bd);cursor:grab;user-select:none}
.fe-peek-ico{display:inline-flex;flex:none}
.fe-peek-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:var(--fs-md);font-weight:600}
.fe-peek-head [data-modes]{flex:none}
.fe-peek-body{flex:1;min-height:0;overflow:auto;outline:none;font-size:var(--fs-md)}
.fe-peek-body .fe-md{font-size:var(--fs-lg)}
/* The same file inside the page, under the line that names it: part of the flow, with its size grip along the foot. */
.fe-peek.inline{position:relative;z-index:auto;margin:var(--sp-3) 0 var(--sp-5);cursor:auto;box-shadow:none;border-left:2px solid var(--ac)}
.fe-peek.inline[hidden]{display:none}
.fe-peek.inline > .fe-peek-head{cursor:auto}
/* The card it came from has just said what the front matter says. */
.fe-peek.inline .fe-md-fm{display:none}
#fe .fe-peek.inline .fe-peek-body > .fe-md{padding:var(--sp-4) var(--sp-6);font-size:var(--fs-md)}
#fe .fe-peek.inline .fe-peek-body > .fe-md > .fe-md-fm + *{margin-top:0}
.fe-peek.inline > .fe-peek-rz{position:static;width:100%;height:var(--sp-4)}
.fe-peek-rz{position:absolute;right:0;bottom:0;width:var(--ctl-xs);height:var(--ctl-xs);z-index:2}
`;
