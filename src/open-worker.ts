// A page on file:// may not start a worker from the extension's own address, so its script is fetched and started from
// the page. Pattern matching runs there, where a slow pattern can be stopped.
export async function openSearchWorker(signal?: AbortSignal): Promise<Worker> {
  const response = await fetch(chrome.runtime.getURL('search-worker.js'), { signal });
  if (!response.ok) throw new Error(`Search worker HTTP ${response.status}`);
  const script = await response.text();
  if (signal?.aborted) throw new Error('search stopped');
  const url = URL.createObjectURL(new Blob([script], { type: 'text/javascript' }));
  try { return new Worker(url); }
  finally { URL.revokeObjectURL(url); }
}
