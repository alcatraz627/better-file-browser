// A markdown document as one web page that looks the way bfb shows it. The page
// carries bfb's own markup and the rules of bfb's stylesheets that touch it,
// read off the open page, so a change to how documents look reaches exports by
// itself. Only the frame around the document is written here.
//
// The same page is what a PDF is printed from, on light paper with page numbers.
import { LIGHT_INK } from './doc-print';
import { esc } from './utils';

/** A selector list cut at its own commas, leaving those inside :is() and quotes alone. */
export function splitSelectors(list: string): string[] {
  const out: string[] = [];
  let depth = 0, quote = '', from = 0;
  for (let i = 0; i < list.length; i++) {
    const c = list[i];
    if (quote) { if (c === quote) quote = ''; continue; }
    if (c === '"' || c === "'") quote = c;
    else if (c === '(' || c === '[') depth++;
    else if (c === ')' || c === ']') depth--;
    else if (c === ',' && !depth) { out.push(list.slice(from, i).trim()); from = i + 1; }
  }
  return [...out, list.slice(from).trim()].filter(Boolean);
}

// What a rule on the frame may pass down to the document. Its layout stays behind.
const PASSED = new Set(['color', 'font', 'font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing', 'text-rendering', '-webkit-font-smoothing']);
// A state a saved page can still be in, left out when asking whether a rule applies.
const STATES = /:(?:hover|focus-visible|focus-within|focus|active|visited|target)(?![\w-])/g;

/** The rules of this page's stylesheets that apply to `doc`, which holds the document under the same ids and attributes as the app. */
export function usedCss(doc: Document, sheets: Iterable<CSSStyleSheet> = document.styleSheets): string {
  const root = doc.querySelector('.fe-md')!;
  const reach = (sel: string): '' | 'frame' | 'doc' => {
    try {
      const hits = doc.querySelectorAll(sel.replace(/::[\w-]+(?:\([^)]*\))?/g, '').replace(STATES, '') || '*');
      if (!hits.length) return '';
      for (const e of hits) if (root.contains(e)) return 'doc';
      return 'frame';
    } catch { return ''; }
  };
  const walk = (rules: CSSRuleList): string => {
    let out = '';
    for (const r of rules) {
      if (r instanceof CSSStyleRule) {
        const doc: string[] = [], frame: string[] = [];
        for (const s of splitSelectors(r.selectorText)) { const at = reach(s); if (at === 'doc') doc.push(s); else if (at) frame.push(s); }
        const body = r.cssText.slice(r.cssText.indexOf('{'));
        if (doc.length) out += `${doc.join(',')}${body}\n`;
        const passed = frame.length ? [...r.style].filter(p => p.startsWith('--') || PASSED.has(p)).map(p => `${p}:${r.style.getPropertyValue(p)}`) : [];
        if (passed.length) out += `${frame.join(',')}{${passed.join(';')}}\n`;
      } else if (r instanceof CSSMediaRule || r instanceof CSSSupportsRule || r instanceof CSSContainerRule) {
        if (r instanceof CSSMediaRule && /print/.test(r.conditionText)) continue;
        const inner = walk(r.cssRules);
        if (inner) out += `${r.cssText.slice(0, r.cssText.indexOf('{'))}{\n${inner}}\n`;
      }
    }
    return out;
  };
  let css = '';
  for (const s of sheets) { try { css += walk(s.cssRules); } catch { /* another site's sheet */ } }
  return css;
}

/** Where `to` is as seen from the document `from`, so a saved page never names folders above what they share. */
export function relativeHref(from: string, to: string): string {
  const a = new URL(from), b = new URL(to, from);
  if (a.protocol !== b.protocol || a.host !== b.host) return b.href;
  if (a.pathname === b.pathname) return b.hash || '#';
  const up = a.pathname.split('/').slice(0, -1), down = b.pathname.split('/');
  while (up.length && down.length > 1 && up[0] === down[0]) { up.shift(); down.shift(); }
  const path = '../'.repeat(up.length) + down.join('/');
  return (!path || /^[^/]*:/.test(path) ? './' : '') + path + b.search + b.hash;
}

const REGION = () => { try { return new Intl.Locale(navigator.language).region; } catch { return ''; } };
const cssText = (s: string) => `"${s.replace(/[\\"]/g, '\\$&').replace(/\s+/g, ' ')}"`;

// Paper, for the PDF and for printing the saved page.
const paper = (title: string) => `
@page{size:${/^(US|CA|MX)$/.test(REGION() ?? '') ? 'letter' : 'A4'};margin:17mm 17mm 19mm;
  @bottom-left{content:${cssText(title.length > 80 ? title.slice(0, 79) + '…' : title)};font:8pt -apple-system,system-ui,sans-serif;color:#66757e}
  @bottom-right{content:counter(page) " / " counter(pages);font:8pt -apple-system,system-ui,sans-serif;color:#66757e}}
@media print{
  html,body,#fe,#fe-page{background:#fff!important;box-shadow:none!important}
  #fe{${LIGHT_INK};color-scheme:light;padding:0;min-height:0}
  #fe *{print-color-adjust:exact;-webkit-print-color-adjust:exact}
  .bfb-toc{display:none}
  .bfb-wrap.bfb-wrap{display:block;max-width:none}
  #fe-page{border-radius:0}
  #fe-page#fe-page > .fe-md{max-width:none;padding:0;font-size:10.5pt;line-height:1.5}
  #fe-page :is(h1,h2,h3,h4,h5,h6){break-after:avoid}
  #fe-page .fe-md > h1:first-child{margin-top:0}
  #fe-page .fe-md > .fe-md-fm + h1{margin-top:.8em}
  #fe-page :is(p,li){orphans:3;widows:3}
  #fe-page :is(.bfb-fig,.fe-md-alert,.fe-md-fm,blockquote,img,tr){break-inside:avoid}
  #fe-page .fe-md-pre{font-size:8.5pt;line-height:1.5;white-space:pre-wrap!important;overflow:visible!important;overflow-wrap:anywhere;max-height:none!important;width:auto!important;min-width:0!important}
  #fe-page .fe-md-l{white-space:pre-wrap!important;width:auto!important;min-width:0!important}
  #fe-page .fe-md-l{padding-left:3.2em;text-indent:-3.2em}
  #fe-page .fe-md-l::before{text-indent:0}
  #fe-page .bfb-fig{padding:8px;background:#fff}
  #fe-page .fe-md-tablewrap{display:block;overflow:visible!important;width:auto!important;max-width:none!important;border:0!important;border-radius:0!important;box-shadow:none!important}
  #fe-page .fe-md-table{width:100%!important;font-size:9.5pt;border:0!important;border-collapse:collapse}
  #fe-page .fe-md-table thead{display:table-header-group}
  #fe-page .fe-md-table :is(th,td){white-space:normal;position:static;border:0;border-bottom:.5pt solid var(--bd)}
  #fe-page a{color:var(--ac)}
  .fe-md-anchor{display:none}
}`;

// A picture scrolls nowhere: the sky spans the whole page, and what would sit past an edge wraps.
const PICTURE = `
#fe{min-height:0;background-attachment:scroll}
.bfb-toc{display:none}
.bfb-wrap.bfb-wrap{display:block}
#fe-page :is(.fe-md-pre,.fe-md-l){white-space:pre-wrap!important;overflow:visible!important;overflow-wrap:anywhere;max-height:none!important;width:auto!important;min-width:0!important}
#fe-page .fe-md-l{padding-left:3.2em;text-indent:-3.2em}#fe-page .fe-md-l::before{text-indent:0}
#fe-page .fe-md-tablewrap{overflow:visible!important}
#fe-page .fe-md-table{width:100%!important}
#fe-page .fe-md-table :is(th,td){white-space:normal;position:static;overflow-wrap:anywhere}`;

// The document's narrow layout asks a container called fe-main for its width, so the card answers to that name.
const FRAME = (theme: string, ground: string, sky: string) => `
*{box-sizing:border-box}
html{color-scheme:${theme};background:${ground};-webkit-text-size-adjust:100%;scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
body{margin:0}
#fe{min-height:100vh;padding:clamp(0px,2vw,24px);background:${sky};background-attachment:fixed}
.bfb-wrap{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;max-width:1120px;margin:0 auto}
#fe-page{min-width:0;border-radius:14px;background:var(--glass);box-shadow:var(--sheet-sh);container:fe-main/inline-size}
#fe-page > .fe-md{padding-bottom:64px}
#fe-page img{cursor:auto}
.bfb-fig{margin:0 0 .9em;padding:16px;text-align:center;border:1px solid var(--bd);border-radius:10px;background:var(--card);overflow-x:auto}
.bfb-fig svg{max-width:100%;height:auto}
.fe-md-code-bar{min-height:28px}
.bfb-toc{padding:16px 18px 0;font-size:13px;line-height:1.4}
.bfb-toc summary{cursor:pointer;font-weight:600;color:var(--mt)}
.bfb-toc a{display:block;padding:4px 0 4px calc(var(--in,0)*14px);color:var(--mt);text-decoration:none;overflow-wrap:anywhere}
.bfb-toc a:hover{color:var(--tx)}
@media (min-width:1100px){.bfb-wrap.toc{grid-template-columns:200px minmax(0,1fr);max-width:1340px}
  .bfb-toc{position:sticky;top:24px;align-self:start;max-height:calc(100vh - 48px);overflow:auto}}`;

/** The doc to draw; `icon` is a picture for the browser tab, when the doc picked one. */
export interface PageDoc { root: HTMLElement; title: string; description: string; icon?: string }

/** What the page is for: a browser, paper (drawn on white whatever the theme), or one picture of all of it. */
export type PageUse = 'web' | 'paper' | 'picture';

/** The whole page as HTML. A long doc gets a contents list beside it unless `contents` is false. */
export function standalonePage(d: PageDoc, live: { app: HTMLElement; page: HTMLElement }, use: PageUse = 'web', contents = true): string {
  const light = use === 'paper';
  const doc = document.implementation.createHTMLDocument(d.title);
  const app = doc.importNode(live.app.cloneNode(false) as HTMLElement), page = doc.importNode(live.page.cloneNode(false) as HTMLElement);
  const theme = light ? 'light' : live.app.dataset.theme ?? 'dark';
  app.dataset.theme = theme;
  page.removeAttribute('style');
  page.append(doc.importNode(d.root, true));
  const wrap = doc.createElement('div');
  wrap.className = 'bfb-wrap';
  const heads = [...page.querySelectorAll<HTMLElement>('.fe-md > :is(h2,h3)[id]')];
  if (contents && heads.length >= 3) {
    wrap.classList.add('toc');
    const nav = doc.createElement('nav');
    nav.className = 'bfb-toc';
    nav.setAttribute('aria-label', 'Contents');
    nav.innerHTML = `<details open><summary>Contents</summary>${heads.map(h => `<a href="#${esc(h.id)}" style="--in:${h.tagName === 'H3' ? 1 : 0}">${esc(h.textContent?.trim() ?? '')}</a>`).join('')}</details>`;
    wrap.append(nav);
  }
  wrap.append(page);
  app.append(wrap);
  doc.body.append(app);
  const seen = getComputedStyle(live.app);
  // The window's own sky may be moving, so it is read off something standing still.
  const still = Object.assign(document.createElement('i'), { hidden: true });
  still.style.background = 'var(--sky)';
  live.app.append(still);
  const image = getComputedStyle(still).backgroundImage;
  still.remove();
  const sky = light ? '#fff' : `${image === 'none' ? '' : image + ' '}${seen.backgroundColor}`;
  const css = usedCss(doc) + FRAME(theme, light ? '#fff' : seen.backgroundColor, sky) + (use === 'picture' ? PICTURE : paper(d.title));
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data: https: http: file:; media-src https: http: file:">
<title>${esc(d.title)}</title>${d.icon ? `\n<link rel="icon" href="${esc(d.icon)}">` : ''}
<meta name="description" content="${esc(d.description)}">
<meta name="generator" content="Better File Browser">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(d.title)}">
<meta property="og:description" content="${esc(d.description)}">
<style>${css.replace(/<\//g, '<\\/')}</style>
</head>
<body>
${app.outerHTML}
</body></html>
`;
}
