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
.fe-peek-rz{position:absolute;right:0;bottom:0;width:var(--ctl-xs);height:var(--ctl-xs);z-index:2}
`;
