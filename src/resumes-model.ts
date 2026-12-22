// The owner's list of Claude sessions to pick up again, kept as a note: one
// command per line, under dated headings. This reads each line into its parts
// (project, session, checkpoint) and adds a new one without repeating it. The
// terminal's `zbfb session add` does the same in native/note_lists.py; both are held to
// tests/fixtures/resumes.json.
import { dayName } from './feedback-model';
import { projectOf } from './project-id';

export interface Resume {
  /** First and last line in the file, counted from 0. */
  from: number; to: number;
  day: string;
  /** The checkpoint file, with ~ written out when the home folder is known. */
  path: string;
  /** The folder it starts in: the one the line changes to first, else the checkpoint's. */
  project: string;
  /** The session's name: the one given with -n, else the one in the file's name. */
  name: string;
  /** Whether the line itself named the session. */
  named: boolean;
  /** The command that starts Claude, `clo` unless the line says otherwise. */
  run: string;
  /** Words after the command, such as "(winhere + vb)". */
  note: string;
  /** The day in the checkpoint's file name, YYYY-MM-DD, or ''. */
  saved: string;
}

type Parts = Omit<Resume, 'from' | 'to' | 'day'>;
const END = /\.claude\.md(?=$|[\s"'`])/g;
// Where the path begins when nothing else says: a word of its own that starts at the root or home.
const WORD = /(?:^|[\s"'`=(])((?:~|\/)[^\s"'`]*\/[^\s"'`/]*)$/;

/** The checkpoint path in a line, and where it ends. It may hold spaces when "/catchup at", a quote or the line's start says where it begins. */
function checkpointIn(s: string): { path: string; end: number } | null {
  const last = [...s.matchAll(END)].pop();
  if (!last) return null;
  const head = s.slice(0, last.index), end = last.index! + last[0].length;
  const said = head.lastIndexOf('/catchup at '), quoted = Math.max(...['"', "'", '`'].map(c => Math.max(head.lastIndexOf(c + '/'), head.lastIndexOf(c + '~/'))));
  const from = said >= 0 ? said + 12 : quoted >= 0 ? quoted + 1 : 0;
  const rest = head.slice(from);
  const path = /^(~|\/)/.test(rest) && rest.includes('/', 1) ? rest : WORD.exec(head)?.[1];
  return path ? { path: path + last[0], end } : null;
}

// A checkpoint kept in a worktree starts in the project itself, so its line changes there first.
const CD = /^`*\s*cd (?:'([^']+)'|"([^"]+)"|([^\s'"]+)) && /;
const shellWord = (p: string) => /[^\w@%+=:,./~-]/.test(p) ? `'${p}'` : p;

/** The session a pasted string names, or null when it holds no checkpoint. */
export function parseResume(raw: string, home = ''): Parts | null {
  const s = raw.replace(/\s+/g, ' ').trim();
  const found = checkpointIn(s);
  if (!found) return null;
  const full = (p: string) => home && p.startsWith('~/') ? home + p.slice(1) : p;
  const path = full(found.path);
  const file = path.split('/').pop()!;
  const stamp = /^_?(\d{4})(\d{2})(\d{2})-(.+)\.claude\.md$/.exec(file);
  const flag = /(?:^|\s)(?:-n|--name)[ =]["']?([\w.-]+)/.exec(s);
  const line = s.replace(/^[-*+] (\[[ xX]\] )?/, ''), cd = CD.exec(line);
  const run = /^`*\s*([A-Za-z][\w.-]*)\s+(?:-|["']\/catchup)/.exec(line.replace(CD, ''));
  const after = s.slice(found.end).replace(/^["'`\s]+/, '').replace(/[`\s]+$/, '');
  return {
    path, project: cd ? full(cd[1] ?? cd[2] ?? cd[3]) : projectOf(path), name: flag?.[1] ?? stamp?.[4] ?? file.replace(/^_|\.claude\.md$/g, ''), named: !!flag,
    run: run?.[1] ?? 'clo', note: after.replace(/^#\s*/, ''), saved: stamp ? `${stamp[1]}-${stamp[2]}-${stamp[3]}` : '',
  };
}

export const catchupLine = (r: Pick<Resume, 'path'>): string => `/catchup at ${r.path}`;
export const resumeCommand = (r: Pick<Resume, 'path' | 'name' | 'run' | 'project'>): string =>
  `${r.project === projectOf(r.path) ? '' : `cd ${shellWord(r.project)} && `}${r.run} -n ${r.name} "${catchupLine(r)}"`;
const resumeLine = (r: Parts): string => `- \`${resumeCommand(r)}\`${r.note ? ` # ${r.note}` : ''}`;

export function readResumes(text: string, home = ''): Resume[] {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const out: Resume[] = [];
  let day = '';
  for (let i = 0; i < lines.length; i++) {
    const head = /^#{1,6}\s+(.*)$/.exec(lines[i]);
    if (head) { day = head[1].trim(); continue; }
    if (/^\s*(```|~~~)/.test(lines[i])) {
      let end = i + 1;
      while (end < lines.length && !/^\s*(```|~~~)\s*$/.test(lines[end])) end++;
      // A line of words right above the block is its label and goes with it; another block's fence or a session of its own is not.
      const above = i > 0 ? lines[i - 1] : '';
      const label = above.trim() && !/^(#|[-*+] |---)|^\s*(```|~~~)/.test(above) && !parseResume(above, home) ? i - 1 : i;
      const p = parseResume(lines.slice(i + 1, end).join(' '), home);
      if (p) out.push({ ...p, from: label, to: Math.min(end, lines.length - 1), day });
      i = end;
      continue;
    }
    const p = parseResume(lines[i], home);
    if (p) out.push({ ...p, from: i, to: i, day });
  }
  return out;
}

/** Take one entry's lines out, found again by its checkpoint in case the file moved on. */
export function dropResume(text: string, path: string, home = ''): string | null {
  const r = readResumes(text, home).find(x => x.path === path);
  if (!r) return null;
  const lines = text.split('\n');
  lines.splice(r.from, r.to - r.from + 1);
  return lines.join('\n');
}

/** Write one entry again in its own place, with some of its parts changed. Null when it is gone, or its new checkpoint is already listed. */
export function editResume(text: string, path: string, parts: Partial<Parts>, home = ''): string | null {
  const all = readResumes(text, home), r = all.find(x => x.path === path);
  if (!r || all.some(x => x !== r && x.path === (parts.path ?? path))) return null;
  const lines = text.split('\n');
  // The words above a fenced command stay as they are.
  const at = /^\s*(```|~~~)/.test(lines[r.from + 1] ?? '') && r.to > r.from + 1 ? r.from + 1 : r.from;
  lines.splice(at, r.to - at + 1, resumeLine({ ...r, ...parts }));
  return lines.join('\n');
}

export interface Added { text: string; did: 'added' | 'updated' | 'already there'; entry: Parts; was?: string }

/**
 * Put a session on the list, newest first under today's heading. The same
 * checkpoint is never listed twice, and a newer checkpoint of the same session
 * in the same project takes the older one's place.
 */
export function addResume(text: string, raw: string | Parts, now = new Date(), home = ''): Added | null {
  const p = typeof raw === 'string' ? parseResume(raw, home) : raw;
  if (!p) return null;
  const all = readResumes(text, home);
  if (all.some(r => r.path === p.path)) return { text, did: 'already there', entry: p };
  const older = all.find(r => r.project === p.project && r.name === p.name);
  let t = text.replace(/\r\n/g, '\n');
  if (older) t = dropResume(t, older.path, home) ?? t;
  const line = resumeLine(p);
  const lines = t.split('\n');
  const today = new RegExp(`^###\\s+${dayName(now).slice(0, 3)}[a-z]*\\.?\\s+0?${now.getDate()}\\s*$`, 'i');
  let at = lines.findIndex(l => today.test(l));
  if (at >= 0) {
    at++;
    while (at < lines.length && !lines[at].trim()) at++;
    lines.splice(at, 0, line);
  } else {
    // The doc's own title may be a ### too, so the first dated heading is the place, else the end.
    at = lines.findIndex(l => /^###\s+[A-Z][a-z]{2,8}\.?\s+\d{1,2}\s*$/.test(l));
    const block = [`### ${dayName(now)}`, '', line, ''];
    if (at >= 0) lines.splice(at, 0, ...block);
    else { while (lines.length && !lines[lines.length - 1].trim()) lines.pop(); lines.push(...(lines.length ? [''] : []), ...block); }
  }
  return { text: lines.join('\n'), did: older ? 'updated' : 'added', entry: p, ...(older ? { was: older.path } : {}) };
}
