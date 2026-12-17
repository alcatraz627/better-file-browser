// What "done" means for a goal, right under its heading. A line that is only
// a list of the usual bars (code complete, reviewed, deployed) becomes a short
// row of them, each ticked once a finished row of that goal says so. Any other
// line is shown whole, as written: "every push gets a review or a line saying
// why not" is not the same as "reviewed". Nothing is invented for a goal
// without an accepted-when line.
import { esc } from './utils';
import type { DirModel, DirSection } from './directions-model';

export interface DoneLevel { id: string; label: string; re: RegExp }
export const DONE_LEVELS: DoneLevel[] = [
  { id: 'code', label: 'code complete', re: /\b(code complete|implemented|built)\b/i },
  { id: 'exercised', label: 'exercised', re: /\b(exercised|smoke[- ]?tested|ran it|run by the agent)\b/i },
  { id: 'reviewed', label: 'reviewed', re: /\breview(ed)?\b/i },
  { id: 'tested', label: 'tested', re: /\b(tested|tests? pass(es)?|suites? pass(es)?)\b/i },
  { id: 'deployed', label: 'deployed', re: /\b(deploy(ed)?|in production|shipped|live)\b/i },
];

/** The bars an accepted-when line lists, in the order work reaches them; none when the line says anything more. */
export function doneLevels(text: string): DoneLevel[] {
  const parts = text.replace(/\.$/, '').split(/,|\band\b/i).map(s => s.trim()).filter(Boolean);
  const of = parts.map(p => DONE_LEVELS.find(l => l.re.test(p) && !p.replace(l.re, '').replace(/\b(by the (agent|bot|owner)|it is|all|the)\b/gi, '').trim()));
  return of.every(Boolean) ? DONE_LEVELS.filter(l => of.includes(l)) : [];
}

const inGoal = (s: DirSection | null, g: DirSection) => { for (let x = s; x; x = x.parent) if (x === g) return true; return false; };

/** Add the done-when line under every goal that has one. Safe to call again. */
export function markDone(m: DirModel): void {
  for (const g of m.sections) {
    if (!g.accepted || g.el.nextElementSibling?.classList.contains('fe-dir-done')) continue;
    const levels = doneLevels(g.accepted);
    const finished = m.rows.filter(r => r.state === 'done' && inGoal(r.section, g)).map(r => r.text + ' ' + (r.el.textContent ?? ''));
    const body = levels.length
      ? levels.map(l => {
        const met = finished.some(t => l.re.test(t));
        return `<span class="chip fe-dir-done-l" data-size="sm"${met ? ' data-met' : ''} title="${met ? 'A finished row says so' : 'Not yet'}">${met ? '✓ ' : ''}${esc(l.label)}</span>`;
      }).join('')
      : '<span class="fe-dir-done-t"></span>';
    const line = document.createElement('div');
    line.className = 'fe-dir-done';
    line.innerHTML = `<span class="fe-dir-done-k">Done when</span>${body}`;
    // Its own links and code come along; the words "Accepted when" are already the label.
    const whole = line.querySelector('.fe-dir-done-t'), src = g.acceptedEl;
    if (whole && src) {
      whole.append(...[...src.cloneNode(true).childNodes]);
      const text = document.createTreeWalker(whole, NodeFilter.SHOW_TEXT);
      let label = /^\s*(✅\s*)?((accepted|done) when\s*:?\s*)?/i.exec(whole.textContent ?? '')![0].length;
      for (let n = text.nextNode() as Text | null; n && label > 0; n = text.nextNode() as Text | null) { const k = Math.min(label, n.data.length); n.data = n.data.slice(k); label -= k; }
    }
    g.el.after(line);
    src?.classList.add('fe-dir-done-src');
  }
}
