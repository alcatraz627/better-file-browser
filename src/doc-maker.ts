// Exports a Markdown file with no bfb page open, for `zbfb export`.
// native/doc_maker.py runs this in a hidden Chrome: it draws the document in the
// same frame and styles a file page has, then hands it to the same exporters the
// Export menu uses, so a file made in the terminal matches one made in bfb.
import { CSS } from './styles';
import { UI_CSS } from './styles-ui';
import { SHELL_CSS } from './styles-shell';
import { renderFile } from './formats';
import { mountDiagram } from './diagram-lab';
import { dressWindow } from './theme';
import { getSettings, importPlan, planImport } from './storage';
import { setLinkHome } from './renderers';
import { docPage, docWord, docZip, type FileFormat } from './doc-export';

interface Order {
  text: string;
  /** The file's own file:// address, which its links and pictures are read from. */
  href: string;
  fmt: FileFormat;
  /** The folder bfb lives in, as an address. */
  home: string;
  /** The person's home folder, for links that start with ~/. */
  user: string;
  /** The person's own look, as bfb stores it. */
  look: Record<string, string>;
  theme?: 'dark' | 'light';
}

const base64 = async (blob: Blob): Promise<string> => {
  const url = await new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result as string); r.onerror = () => no(r.error); r.readAsDataURL(blob); });
  return url.slice(url.indexOf(',') + 1);
};

/** What the extension would answer, as far as drawing a document needs it. */
function standIn(home: string): void {
  const g = globalThis as unknown as { chrome?: Record<string, unknown> };
  g.chrome = {
    ...(g.chrome ?? {}),
    runtime: {
      getURL: (p: string) => home + p,
      sendMessage: (msg: { type: string; url?: string }, cb: (r: unknown) => void) => {
        if (msg.type !== 'bfb-fetch-image') { cb({ ok: false }); return; }
        fetch(msg.url!).then(r => r.blob()).then(async b => cb({ ok: true, base64: await base64(b), type: b.type }), () => cb({ ok: false }));
      },
    },
    storage: { local: { get: async () => ({}), set: async () => undefined } },
  };
}

/** Make one file. A web page, and the page a PDF or a picture is taken of, come back as `html`; the rest as `base64`. */
async function make(o: Order): Promise<{ html?: string; base64?: string; missing?: number }> {
  standIn(o.home);
  setLinkHome(o.user);
  importPlan(planImport(o.look));
  if (o.fmt === 'zip') { const z = await docZip(o.text, o.href); return { base64: await base64(z.blob), missing: z.missing }; }
  const style = document.createElement('style');
  style.textContent = CSS + UI_CSS + SHELL_CSS;
  document.head.append(style);
  document.body.innerHTML = '<div id="fe" class="fe-file-page"><div id="fe-main"><div id="fe-page"></div></div></div>';
  const fe = document.getElementById('fe')!, page = document.getElementById('fe-page')!;
  dressWindow(fe, getSettings());
  if (o.theme) fe.dataset.theme = o.theme;
  page.innerHTML = renderFile(o.text, 'md', o.href, 'page');
  await Promise.all([...page.querySelectorAll<HTMLElement>('.fe-md-mermaid')].map((block, i) => new Promise<void>(done => {
    const src = block.querySelector('.fe-md-mermaid-source')?.textContent ?? '';
    // A diagram that will not draw is left out, as it is in the menu's exports.
    setTimeout(done, 15_000);
    void mountDiagram(block.querySelector<HTMLElement>('.fe-md-mermaid-view')!, { src, name: `diagram-${i}`, compact: true, onReady: () => done(), onError: () => done() });
  })));
  // Pictures are read off the page for Word, so they have to be there first.
  page.querySelectorAll('img').forEach(i => { i.loading = 'eager'; });
  await Promise.all([...page.querySelectorAll('img')].map(i => i.decode().catch(() => undefined)));
  await document.fonts.ready;
  if (o.fmt === 'docx') return { base64: await base64(await docWord(o.text, o.href, page)) };
  return { html: await docPage(o.text, o.href, page, o.fmt === 'html' ? 'web' : o.fmt === 'pdf' ? 'paper' : 'picture') };
}
(globalThis as unknown as { bfbMake: typeof make }).bfbMake = make;
