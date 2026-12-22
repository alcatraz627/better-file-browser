// A Jupyter notebook as a document: its words, its code, and what the code
// printed or drew, in order. Written out as Markdown, so it is drawn like any
// other document here. Nothing in it is run.
interface Output { text?: string | string[]; data?: Record<string, string | string[]>; ename?: string; evalue?: string }
interface Cell { cell_type?: string; source?: string | string[]; outputs?: Output[] }

const OUTPUT_MAX = 20_000;   // characters shown of one printed result
const joined = (s: string | string[] | undefined): string => Array.isArray(s) ? s.join('') : s ?? '';

/** A fenced block, with a fence longer than any inside it. */
function fenced(text: string, lang: string): string {
  const longest = Math.max(2, ...(text.match(/`{3,}/g) ?? []).map(f => f.length));
  const fence = '`'.repeat(longest + 1);
  return `${fence}${lang}\n${text.replace(/\n$/, '')}\n${fence}`;
}

function output(o: Output): string {
  if (o.ename) return fenced(`${o.ename}: ${o.evalue ?? ''}`, 'text');
  for (const kind of ['image/png', 'image/jpeg']) {
    const pic = joined(o.data?.[kind]).replace(/\s/g, '');
    if (pic) return `![Output](data:${kind};base64,${pic})`;
  }
  if (o.data?.['text/markdown']) return joined(o.data['text/markdown']);
  const text = joined(o.text ?? o.data?.['text/plain']);
  return text.trim() ? fenced(text.length > OUTPUT_MAX ? text.slice(0, OUTPUT_MAX) + '\n…' : text, 'text') : '';
}

/** The notebook's text as Markdown. Throws when it is not a notebook. */
export function notebookMarkdown(json: string): string {
  const book = JSON.parse(json) as { cells?: Cell[]; metadata?: { kernelspec?: { language?: string }; language_info?: { name?: string } } };
  if (!Array.isArray(book.cells)) throw new Error('it has no cells');
  const lang = book.metadata?.language_info?.name ?? book.metadata?.kernelspec?.language ?? 'python';
  return book.cells.flatMap(c => {
    const text = joined(c.source);
    if (c.cell_type !== 'code') return [c.cell_type === 'raw' ? fenced(text, 'text') : text];
    return [text.trim() ? fenced(text, lang) : '', ...(c.outputs ?? []).map(output)];
  }).filter(Boolean).join('\n\n');
}
