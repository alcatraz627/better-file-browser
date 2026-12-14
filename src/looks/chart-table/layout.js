// Gathers the bars that head the page into one title block at the top of the main sheet, so the
// sidebar can run the full height beside it. Every element keeps its id, its listeners and its
// parent bar (the path area still owns its buttons for the arrow keys); nothing new is drawn.
export function layout() {
  const $ = id => document.getElementById(id);
  const main = $('fe-main'), status = $('fe-statusbar');
  if (!main || !status || $('ct-head')) return;
  const head = document.createElement('header');
  head.id = 'ct-head';
  main.prepend(head);
  for (const id of ['fe-tabbar', 'fe-bar', 'fe-toolbar', 'fe-fp-bar', 'fe-statusbar']) { const e = $(id); if (e) head.append(e); }
  // What the folder holds, or what kind of file it is, joins the other facts on the route line.
  for (const id of ['fe-fp-meta', 'fe-count']) { const e = $(id); if (e) status.prepend(e); }
  $('fe').classList.add('ct-sheet');
}
