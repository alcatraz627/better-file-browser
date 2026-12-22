// What bfb draws over a website from its own side of the wall: the page panel
// and the card for a spoken form. Each is this one page in a frame of its own,
// so the site can neither read it nor press anything in it.
//
// It listens only for bfb's own script on the page, which is the only one that
// can open a port named with this frame's key. A site that puts this page in a
// frame of its own gets a blank one.
import { loadKv } from './kv';
import { frameLook } from './frame-look';
import { mountPanel, PANEL_CSS } from './panel-page';
import { FIND_DOC_CSS } from './find-doc';
import { PANEL_PORT } from './panel-wire';
import { SAY_PORT } from './say-wire';
import { startSay } from './say-form';
import { initTooltips } from './tooltip';

type Hear = (m: never) => void;
const DRAW: Record<string, (port: chrome.runtime.Port) => Hear> = {
  [SAY_PORT]: startSay,
  [PANEL_PORT]: port => {
    const { fe, dress } = frameLook('', PANEL_CSS + FIND_DOC_CSS);
    const hear = mountPanel(fe, dress, m => { try { port.postMessage(m); } catch { /* the page has gone */ } });
    initTooltips(fe);
    return hear;
  },
};

const key = location.hash.slice(1);
const ready = loadKv().catch(() => { /* the usual look is used */ });
chrome.runtime.onConnect.addListener(port => {
  const draw = Object.entries(DRAW).find(([name]) => key && port.name === name + key)?.[1];
  if (!draw || port.sender?.id !== chrome.runtime.id) return;
  // Nothing said before the settings are read is lost: each message waits for the drawing.
  const drawn = ready.then(() => draw(port));
  port.onMessage.addListener(m => void drawn.then(hear => hear(m as never)));
});
