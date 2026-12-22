// The keys bfb answers on every website. Chrome holds them, since they work
// before a page has loaded anything of bfb's: an extension names them and may
// read what they are now, and only the person changes one, on Chrome's own
// shortcuts page. The page panel and Settings both show them from here.

/** A website key: what it does, and the keys as Chrome shows them, or '' when it has none. */
export interface SiteKey { id: 'lights-toggle' | 'mark' | 'speak' | 'panel'; label: string; keys: string }

const LABEL: Record<SiteKey['id'], string> = { 'lights-toggle': 'Dark mode', mark: 'Comment or pin', speak: 'Speak into a form', panel: 'This panel' };

/** The keys as they are now; empty when the extension was just reloaded and the page cannot ask. */
export async function siteKeys(): Promise<SiteKey[]> {
  try {
    const r = await chrome.runtime.sendMessage({ type: 'bfb-site-keys' }) as { keys?: { name: string; shortcut: string }[] } | undefined;
    return (Object.keys(LABEL) as SiteKey['id'][]).flatMap(id => {
      const k = r?.keys?.find(x => x.name === id);
      return k ? [{ id, label: LABEL[id], keys: k.shortcut }] : [];
    });
  } catch { return []; }
}
