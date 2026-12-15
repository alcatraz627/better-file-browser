// How much of a file bfb reads on its own account, the same for the extension's worker and the phone page. A file the
// person opens is not held to these; what a search or a copy reads in passing is.
export const FILE_MAX = 2 * 1024 * 1024;
export const LISTING_MAX = 5 * 1024 * 1024;
export const IMAGE_MAX = 40 * 1024 * 1024;

const mb = (n: number) => `${n / 1024 / 1024} MB`;

/** What a search may read of an address: a folder's listing may be longer than a file. */
export const searchLimit = (url: string): { max: number; what: string } =>
  url.endsWith('/') ? { max: LISTING_MAX, what: 'folder listing' } : { max: FILE_MAX, what: 'file' };

/** An answer's bytes, given up as soon as they pass the limit rather than once all have arrived. */
async function readBytes(res: Response, max: number, what: string): Promise<Uint8Array> {
  const reader = res.body!.getReader(), parts: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) { await reader.cancel(); throw new Error(`${what} exceeds ${mb(max)}`); }
    parts.push(value);
  }
  const all = new Uint8Array(size);
  let at = 0;
  for (const p of parts) { all.set(p, at); at += p.byteLength; }
  return all;
}

/** The text a search reads at an address, or a refusal when there is too much of it. */
export async function readForSearch(res: Response, url: string): Promise<string> {
  const { max, what } = searchLimit(url);
  if (res.body) return new TextDecoder().decode(await readBytes(res, max, what));
  const text = await res.text();
  if (text.length > max) throw new Error(`${what} exceeds ${mb(max)}`);
  return text;
}

/** A picture as a message can carry it: its bytes in base64, and its type. */
export async function imageReply(res: Response): Promise<{ ok: true; base64: string; type: string }> {
  const bytes = res.body ? await readBytes(res, IMAGE_MAX, 'image') : new Uint8Array();
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return { ok: true, base64: btoa(bin), type: res.headers.get('content-type') || '' };
}
