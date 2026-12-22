// The page panel's side on the web page. The panel itself is a page of the
// extension in a frame (panel-page.ts); this tells it what the page holds and
// does on the page what was pressed in it.
import { lightsState, setLightsMode, toggleLights } from './site-lights';
import { commentOnSelection, deleteMark, isFound, marksMarkdown, onMarksChange, pageMarks, reveal, startPinDrop } from './site-marks';
import { PANEL_PORT, type FromPanel, type PanelState, type ToPanel } from './panel-wire';
import { openSiteFrame, type SiteFrame } from './site-frame-host';
import { isDark, overlay } from './site-tools-overlay';
import { formSize, speakToForm } from './site-say';
import type { SiteKey } from './site-keys';

let panel: SiteFrame<ToPanel> | null = null;

const stateNow = (): PanelState => {
  const { mode, applied, fromDefault, note } = lightsState();
  return {
    host: location.hostname, dark: isDark(), mode, applied, fromDefault, note, fields: formSize(),
    marks: pageMarks().map(m => ({ id: m.id, kind: m.kind, note: m.note, quote: m.quote?.exact.slice(0, 200) ?? '', found: isFound(m) })),
  };
};

// Pressing in the panel leaves the words selected on the page as they were.
const commentOrPin = () => { if (getSelection()?.isCollapsed === false) commentOnSelection(); else startPinDrop(); };

function hear(m: FromPanel): void {
  const mark = 'id' in m ? pageMarks().find(x => x.id === m.id) : undefined;
  switch (m.k) {
    case 'mode': void setLightsMode(m.mode, 'site'); return;
    case 'default': void setLightsMode(lightsState().mode, 'default'); return;
    case 'lights': void toggleLights(); return;
    case 'pin': startPinDrop(); return;
    case 'comment': commentOnSelection(); return;
    case 'mark': commentOrPin(); return;
    case 'copy': panel?.tell({ k: 'copy', text: marksMarkdown() }); return;
    case 'speak': panel?.close(); speakToForm(); return;
    case 'close': panel?.close(); return;
    case 'size': if (panel && Number.isFinite(m.h)) panel.box.style.height = `${Math.max(160, m.h + 2)}px`; return;
    case 'show': if (mark) reveal(mark); return;
    case 'delete': if (mark) deleteMark(mark); return;
  }
}

/** A website key was pressed: its row in the open panel lights for a moment. */
export const showPressed = (id: SiteKey['id']): void => panel?.tell({ k: 'pressed', id });

export function togglePanel(): void {
  if (panel) { panel.close(); return; }
  const send = () => panel?.tell({ k: 'state', state: stateNow() });
  const stop = onMarksChange(send);
  panel = openSiteFrame<ToPanel, FromPanel>({
    port: PANEL_PORT, name: 'panel', label: 'bfb page tools', hear, lit: send,
    // A note being written, or a pin being placed, has the first say over an Esc.
    esc: () => !overlay().querySelector('.card, .veil'),
    closed: () => { stop(); panel = null; },
  });
}
