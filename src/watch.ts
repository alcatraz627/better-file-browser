// Notice files changing on disk. Each part that wants to know (the file page,
// the editor, the comments panel) registers a check here, and one timer runs
// them all every two seconds. Nothing runs while the tab is hidden, a part can
// pause its own check (while it saves or edits), and a check still running
// from the last tick is not started again.

const EVERY_MS = 2000;

// A check still running after this many ticks is given up on and run again,
// so a reply that never comes cannot stop a part's watching for good.
const STALE_TICKS = 3;

// `run` names the check under way (0 for none) and `ticks` is how long it has been going.
interface Sub { check: () => unknown; pause?: () => boolean; run: number; ticks: number }
let runs = 0;
const subs = new Set<Sub>();
let timer = 0;

function tick(): void {
  if (document.visibilityState !== 'visible') return;
  for (const s of subs) {
    if (s.run && ++s.ticks <= STALE_TICKS) continue;
    let paused: boolean;
    try { paused = !!s.pause?.(); } catch { paused = true; }
    if (paused) { s.run = 0; continue; }
    const run = s.run = ++runs;
    s.ticks = 1;
    Promise.resolve().then(s.check).catch(() => { /* the check reports its own failures */ })
      .finally(() => { if (s.run === run) s.run = 0; });
  }
}

/** Run `check` on the shared clock until the returned function is called. It returns everything it started, so the
 *  next one waits for all of it. */
export function watch(check: () => unknown, o: { pause?: () => boolean } = {}): () => void {
  const s: Sub = { check, pause: o.pause, run: 0, ticks: 0 };
  subs.add(s);
  if (!timer) timer = window.setInterval(tick, EVERY_MS);
  return () => {
    subs.delete(s);
    if (!subs.size) { clearInterval(timer); timer = 0; }
  };
}
