// What a spoken line is for, read from how it starts: "make a note that…",
// "search for…", "open downloads", "remind me on Friday to…". It splits the
// asking from the words themselves and finds a time when one was said. No
// model and no page here, so it answers at once and is unit-tested.

export type TalkTo = 'note' | 'ask' | 'search' | 'feedback' | 'open';
/** `sure` is false when nothing in the line said where it goes. */
export interface Meant { to: TalkTo; words: string; at: Date | null; sure: boolean }

const POLITE = /^(?:(?:hey|ok|okay|so|um|uh|please|can you|could you|would you|i want to|i'd like to|let's)[\s,]+)+/i;
const SAID = String.raw`(?:\s+(?:that|saying|to say|to|about|for|called))?[\s:,.-]*`;
// The first that fits wins. A line that is itself a question keeps all its words.
const LEADS: [TalkTo, RegExp][] = [
  ['feedback', new RegExp(String.raw`^(?:(?:file|add|give|leave|send)\s+)?(?:(?:a|some|this as)\s+)?(?:feedback|bug(?:\s+report)?)\b(?:\s+(?:for|on|about)\s+(?:b\s?f\s?b|the browser))?${SAID}`, 'i')],
  ['note', new RegExp(String.raw`^(?:(?:make|take|write|add|create|save|jot|start)(?:\s+(?:me|down))?\s+(?:a\s+)?(?:quick\s+|new\s+)?note(?:\s+down)?|note(?:\s+to\s+self|\s+down)?|write\s+(?:this\s+)?down|jot\s+(?:this\s+)?down|remember)\b${SAID}`, 'i')],
  ['note', /^remind me\b[\s,]*/i],
  ['search', /^(?:search|look)\s+(?:for|up)\s+|^search\s+|^find\s+(?:me\s+)?|^where(?:'s|\s+is|\s+are)\s+/i],
  ['open', /^(?:open(?:\s+up)?|go\s+to|take\s+me\s+to|show\s+me)\s+/i],
  ['ask', /^ask(?:\s+(?:the\s+chat|gemma|gemini|claude|it|about))*[\s:,]+/i],
];
const QUESTION = /^(?:what|why|how|when|who|which|explain|summari[sz]e|tell me|does|do|is|are|was|did|should|can)\b/i;

const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
const NUMBERS: Record<string, number> = { a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, fifteen: 15, twenty: 20, thirty: 30, 'forty-five': 45, half: 0.5 };
const HOUR = String.raw`(?:at\s+)?(\d{1,2})(?:[:.](\d\d))?\s*(a\.?m\.?|p\.?m\.?)|at\s+(\d{1,2})(?:[:.](\d\d))?|at\s+(noon|midnight)`;
const IN = /\bin\s+(half\s+an|an?|\d+|[a-z-]+)\s+(minute|hour|day|week)s?\b/i;
const DAY = new RegExp(String.raw`\b(?:(?:on|by|this|next)\s+)?(today|tonight|tomorrow(?:\s+(?:morning|afternoon|evening|night))?|${DAYS.join('|')}|next\s+week)\b`, 'i');
const PART: Record<string, number> = { morning: 9, afternoon: 15, evening: 19, night: 21 };
const DEFAULT_HOUR = 9;

const HOURS = ['twelve', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const SAID_HOUR = `(${HOURS.slice(1).join('|')}|1[0-2]|[1-9])`;
/** Clock times as they are said ("at five", "half past four", "quarter to six") in digits, so one pattern reads them all. */
const inDigits = (t: string): string => {
  const n = (w: string) => Number(w) || HOURS.indexOf(w.toLowerCase(), 1);
  return t.replace(new RegExp(String.raw`\b(?:at\s+)?(half past|quarter past|quarter to)\s+${SAID_HOUR}\b`, 'gi'), (all, part: string, h: string) =>
    /to$/i.test(part) ? `at ${n(h) === 1 ? 12 : n(h) - 1}:45` : `at ${n(h)}:${/^half/i.test(part) ? '30' : '15'}`)
    .replace(new RegExp(String.raw`\bat\s+${SAID_HOUR}\b(?!\s*(?:%|percent|[:.]\d))`, 'gi'), (all, h: string) => `at ${n(h)}`)
    .replace(new RegExp(String.raw`\b${SAID_HOUR}\s+(?=[ap]\.?\s?m\b)`, 'gi'), (all, h: string) => `${n(h)} `);
};

/** The time a line names, with the line as it reads without it. A day alone rings at nine; an hour alone is its next one. */
export function timeIn(said: string, now = new Date()): { at: Date; rest: string } | null {
  const text = inDigits(said);
  const inIt = IN.exec(text);
  if (inIt) {
    const n = /^half/i.test(inIt[1]) ? 0.5 : Number(inIt[1]) || NUMBERS[inIt[1].toLowerCase()];
    if (n) return { at: new Date(now.getTime() + n * { minute: 60e3, hour: 3600e3, day: 86400e3, week: 604800e3 }[inIt[2].toLowerCase() as 'day']), rest: without(text, inIt) };
  }
  const day = DAY.exec(text), hour = new RegExp(String.raw`\b(?:${HOUR})(?=\W|$)`, 'i').exec(text);
  if (!day && !hour) return null;
  const at = new Date(now);
  const word = day?.[1].toLowerCase() ?? '';
  if (word.startsWith('tomorrow')) at.setDate(at.getDate() + 1);
  else if (word.startsWith('next')) at.setDate(at.getDate() + 7);
  else if (DAYS.includes(word)) at.setDate(at.getDate() + ((DAYS.indexOf(word) - now.getDay() + 7) % 7 || 7));
  let h = word === 'tonight' ? PART.night - 1 : PART[word.split(/\s+/)[1] ?? ''] ?? DEFAULT_HOUR, m = 0;
  if (hour) {
    h = hour[6] ? (/noon/i.test(hour[6]) ? 12 : 0) : Number(hour[1] ?? hour[4]) % 24;
    m = Number(hour[2] ?? hour[5] ?? 0);
    const half = hour[3]?.toLowerCase();
    if (half?.startsWith('p') && h < 12) h += 12;
    else if (half?.startsWith('a') && h === 12) h = 0;
    // "At five" said without a half of the day is the afternoon one, and "at nine" the morning one.
    else if (!half && hour[4] && h > 0 && h < 7) h += 12;
  }
  at.setHours(h, m, 0, 0);
  if (at <= now) at.setDate(at.getDate() + 1);
  const cuts = [day, hour].filter((x): x is RegExpExecArray => !!x).sort((a, b) => b.index - a.index);
  return { at, rest: cuts.reduce((t, c) => without(t, c), text) };
}
const without = (t: string, m: RegExpExecArray): string => tidy(`${t.slice(0, m.index)} ${t.slice(m.index + m[0].length)}`);
const tidy = (t: string): string => t.replace(/\s+([,.!?])/g, '$1').replace(/\s{2,}/g, ' ').replace(/^[\s,.;:]+/, '').replace(/[\s,;:]+$/, '').replace(/,\s*\./g, '.').trim();
const capital = (t: string): string => t.replace(/^[a-z]/, c => c.toUpperCase());

const REMIND = /[\s,.]*(?:\band\s+)?\bremind me\b(?:\s+(?:about\s+(?:it|this|that)|to|that))?/i;

/** Read one spoken line. */
export function readTalk(said: string, now = new Date()): Meant {
  const line = tidy(said.replace(POLITE, ''));
  for (const [to, lead] of LEADS) {
    const m = lead.exec(line);
    if (!m) continue;
    const words = line.slice(m[0].length);
    if (!words.trim()) break;
    if (to !== 'note') return { to, words: to === 'ask' || to === 'feedback' ? capital(tidy(words)) : tidy(words).replace(/[.?!]+$/, ''), at: null, sure: true };
    // Only a line that asks to be reminded sets a time; "note that the shop opens on Friday" is about Friday.
    const asked = /remind me/i.test(line), when = asked ? timeIn(words, now) : null;
    const rest = tidy((when?.rest ?? words).replace(REMIND, '').replace(/^(?:to|that|about)\s+/i, ''));
    if (!/\w/.test(rest)) break;
    return { to, words: capital(rest || words), at: when?.at ?? null, sure: true };
  }
  return QUESTION.test(line) || /\?$/.test(line) ? { to: 'ask', words: capital(line), at: null, sure: true } : { to: 'note', words: capital(line), at: null, sure: false };
}
