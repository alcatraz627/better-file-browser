// Asks the page the test phone's Chrome is showing. Only a page of stand.mjs is ever asked.
//
//   node e2e/redmi/page.mjs js EXPRESSION          prints what it gives
//   node e2e/redmi/page.mjs pinch X Y SCALE        two fingers, at a place in the page's own pixels
import { phone } from './adb.mjs';

const PORT = 48222;
phone('forward', `tcp:${PORT}`, 'localabstract:chrome_devtools_remote');
const [verb, ...rest] = process.argv.slice(2);
const tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
for (const t of tabs.filter(x => x.type === 'page' && /^http:\/\/localhost:48(106|123)\//.test(x.url))) {
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  let n = 0;
  const ask = (method, params) => new Promise(r => { const id = ++n; ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id === id) r(m.result ?? m.error); }); ws.send(JSON.stringify({ id, method, params })); });
  const run = expression => ask('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  const seen = await Promise.race([run('document.visibilityState'), new Promise(r => setTimeout(r, 1500))]);
  if (seen?.result?.value !== 'visible') { ws.close(); continue; }
  if (verb === 'pinch') { const [x, y, scaleFactor] = rest.map(Number); await ask('Input.synthesizePinchGesture', { x, y, scaleFactor, relativeSpeed: 400, gestureSourceType: 'touch' }); process.exit(0); }
  const r = await run(rest.join(' '));
  console.log(JSON.stringify(r.exceptionDetails?.exception?.description ?? r.result?.value ?? null));
  process.exit(0);
}
console.log('the phone is not showing a page of stand.mjs');
process.exit(1);
