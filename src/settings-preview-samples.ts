// The made-up pages the Settings preview draws: folders, documents, code files
// and decision pages, several of each so the die has something to show. Every
// page is drawn in blocks; only a window's tab carries words.
import type { Entry } from './types';

const DAY = 86_400_000;
const at = (days: number) => Date.now() - days * DAY;
const entry = (name: string, isDir: boolean, rawBytes: number, ageDays: number): Entry =>
  ({ name, href: name, isDir, isParent: false, isHidden: name.startsWith('.'), rawBytes, dateMs: at(ageDays), dateStr: '' });
const dir = (name: string, ageDays: number) => entry(name, true, 0, ageDays);
const file = (name: string, bytes: number, ageDays: number) => entry(name, false, bytes, ageDays);

/** A folder: its name on the tab, what it holds, and what the first folder in it holds, for Tree. */
export interface FolderSample { name: string; items: Entry[]; kids: Entry[] }

/** Four folders, each varied enough that every sort and grouping reorders it. */
export const FOLDERS: FolderSample[] = [
  { name: 'project', items: [dir('docs', 3), dir('src', 1), file('readme.md', 2_400, 5), file('notes.md', 9_800, .5), file('photo.png', 820_000, 9), file('build.zip', 4_200_000, 2), file('.env', 180, 20)],
    kids: [file('guide.md', 6_100, 3), file('setup.md', 1_900, 4)] },
  { name: 'Pictures', items: [dir('Trips', 30), file('beach.jpg', 3_400_000, 12), file('city.png', 1_200_000, 2), file('logo.svg', 14_000, 60), file('scan.pdf', 640_000, 7), file('family.heic', 2_800_000, 1), file('.DS_Store', 6_000, 90)],
    kids: [file('rome.jpg', 2_100_000, 31), file('alps.jpg', 2_600_000, 33)] },
  { name: 'Downloads', items: [dir('installers', 14), file('invoice.pdf', 88_000, 1), file('data.csv', 410_000, 3), file('song.mp3', 6_200_000, 8), file('clip.mp4', 48_000_000, 2), file('archive.tar.gz', 19_000_000, 40), file('slides.key', 7_700_000, 6)],
    kids: [file('setup.dmg', 120_000_000, 14)] },
  { name: 'api', items: [dir('handlers', 2), dir('tests', 6), file('server.ts', 12_000, .2), file('config.json', 900, 10), file('schema.sql', 5_400, 15), file('Makefile', 1_100, 25), file('.gitignore', 120, 45)],
    kids: [file('users.ts', 4_300, 2), file('files.ts', 7_800, 1), file('auth.ts', 3_100, 5)] },
];

// Block shorthands: a line of a given share of its row, a run of code tokens.
export const ln = (w: number, cls = 'd-p') => `<i class="${cls}" style="--w:${w}"></i>`;
export const toks = (list: [string, number][]) => list.map(([k, w]) => `<b class="t-${k}" style="--w:${w}"></b>`).join('');
const code = (rows: [string, number][][]) => `<i class="d-code">${rows.map(r => `<i class="c-r">${toks(r)}</i>`).join('')}</i>`;
const li = (w: number) => `<i class="d-li"><b></b>${ln(w)}</i>`;
const task = (w: number, done: boolean) => `<i class="d-task${done ? ' done' : ''}"><b></b>${ln(w)}</i>`;
const table = (rows: number, cols = 3) => `<i class="d-table${cols === 4 ? ' c4' : ''}">${'<b></b>'.repeat(rows * cols)}</i>`;
const tags = (n: number) => `<i class="d-tags">${'<b></b>'.repeat(n)}</i>`;
const img = (h: number, tint = 0) => `<i class="d-img" data-tint="${tint}" style="--h:${h}"></i>`;
const fm = (rows: number) => `<i class="d-fm">${Array.from({ length: rows }, (_, i) => `<i class="c-r">${toks([['k', 10 + i * 2], ['p', 3], ['s', 18 + (i * 7) % 16]])}</i>`).join('')}</i>`;
const hr = '<i class="d-hr"></i>';

/** Five documents, each its own mix of parts, under the name its tab shows. */
export const DOCS: { name: string; body: string }[] = [
  { name: 'plan.md', body: ln(.62, 'd-h1') + tags(3) + ln(1) + ln(.94) + ln(.7) + ln(.4, 'd-h2') + li(.8) + li(.66) + li(.74) + ln(.4, 'd-h2') + table(3) + ln(.88) },
  { name: 'trip-notes.md', body: ln(.5, 'd-h1') + img(22, 1) + ln(1) + ln(.82) + `<i class="d-quote">${ln(.9)}${ln(.6)}</i>` + ln(.36, 'd-h2') + li(.7) + li(.5) + ln(.96) + ln(.74) },
  { name: 'report.md', body: ln(.7, 'd-h1') + ln(1) + ln(.9) + '<i class="d-call"></i>' + ln(.42, 'd-h2') + code([[['k', 12], ['f', 22], ['p', 8], ['s', 30]], [['k', 10], ['v', 18], ['p', 6], ['n', 8]]]) + ln(.42, 'd-h2') + table(2) + ln(.8) },
  { name: 'todo.md', body: fm(3) + ln(.4, 'd-h1') + task(.7, true) + task(.55, true) + task(.8, false) + task(.62, false) + ln(.3, 'd-h2') + task(.74, false) + task(.48, false) + hr + ln(.9) },
  { name: 'release.md', body: ln(.56, 'd-h1') + ln(.34, 'd-sub') + hr + ln(.3, 'd-h2') + li(.86) + li(.6) + ln(.3, 'd-h2') + `<i class="d-cols">${img(30, 2)}<i>${ln(1)}${ln(.9)}${ln(.7)}${ln(.84)}</i></i>` + table(3, 4) },
];

/** Four code files, the long line of each showing Wrap lines. */
export const CODES: { name: string; rows: [string, number][][] }[] = [
  { name: 'app.ts', rows: [[['c', 46]], [['k', 12], ['v', 14], ['p', 4], ['f', 20], ['p', 6]], [['p', 4], ['k', 10], ['f', 16], ['p', 4], ['s', 34], ['p', 4]], [['p', 8], ['v', 12], ['p', 4], ['s', 58], ['p', 6], ['v', 30], ['p', 4], ['n', 10], ['p', 4]], [['p', 4], ['k', 12], ['v', 10]], [['p', 4]], [], [['k', 14], ['f', 18], ['p', 8]], [['p', 6], ['f', 14], ['p', 4], ['s', 24], ['p', 4]], [['p', 4]]] },
  { name: 'build.py', rows: [[['k', 12], ['v', 18]], [['k', 12], ['v', 10], ['k', 12], ['v', 14]], [], [['k', 8], ['f', 20], ['p', 10]], [['p', 6], ['c', 40]], [['p', 6], ['v', 14], ['p', 4], ['f', 18], ['p', 4], ['s', 56], ['p', 4], ['v', 22], ['p', 4], ['n', 6], ['p', 4]], [['p', 6], ['k', 12], ['v', 16]], [], [['k', 4], ['v', 10], ['p', 4], ['s', 18]]] },
  { name: 'theme.css', rows: [[['f', 18], ['p', 4]], [['p', 6], ['v', 20], ['p', 4], ['n', 12]], [['p', 6], ['v', 26], ['p', 4], ['f', 14], ['p', 4], ['n', 10], ['p', 4], ['s', 48], ['p', 4], ['n', 14], ['p', 6]], [['p', 6], ['v', 14], ['p', 4], ['s', 18]], [['p', 4]], [], [['f', 24], ['p', 4]], [['p', 6], ['v', 16], ['p', 4], ['n', 10]], [['p', 4]]] },
  { name: 'deploy.sh', rows: [[['c', 30]], [['k', 8], ['v', 16], ['p', 4], ['s', 22]], [], [['f', 14], ['p', 4], ['v', 12], ['p', 4], ['s', 52], ['p', 4], ['v', 26], ['p', 4], ['s', 18]], [['k', 6], ['p', 4], ['v', 14], ['p', 4], ['k', 8]], [['p', 6], ['f', 12], ['s', 20]], [['k', 6]], [], [['f', 18], ['p', 4], ['n', 6]]] },
];

/** A decision page: its file name, and its cards drawn in blocks. */
export interface DpSample { name: string; body: string }
const q = (w: number) => `<i class="dp-q" style="--w:${w}"></i>`;
const opt = (w: number, on = false, rec = false) => `<i class="dp-opt${on ? ' on' : ''}"><b></b>${ln(w)}${rec ? '<s class="dp-rec"></s>' : ''}</i>`;
const pic = (tint: number, on = false, rec = false) => `<i class="dp-pic${on ? ' on' : ''}"><i class="dp-shot" data-tint="${tint}"></i><i class="dp-lab"><b></b>${ln(.6)}${rec ? '<s class="dp-rec"></s>' : ''}</i></i>`;
const card = (id: number, inner: string) => `<i class="dp-card"><i class="dp-top"><u>${'<b></b>'.repeat(String(id).length + 1)}</u>${q(.55 + (id % 3) * .1)}<s class="dp-agree"></s></i>${inner}</i>`;
const marked = `<i class="dp-pic wide"><i class="dp-shot" data-tint="3"><i class="dp-mark" style="--x:.12;--y:.18;--mw:.34;--mh:.26"><b></b></i><i class="dp-mark" style="--x:.6;--y:.52;--mw:.24;--mh:.3"><b></b></i></i>${ln(.46, 'dp-cap')}<i class="dp-key"><b></b>${ln(.24)}<b></b>${ln(.2)}</i></i>`;

/** Three decision pages: picture choices, worded options, and a marked picture to agree with. */
export const DPS: DpSample[] = [
  { name: 'look.dp.md', body: card(1, `<i class="dp-pics">${pic(0, true, true)}${pic(1)}${pic(2)}</i>`) + card(2, `<i class="dp-opts">${opt(.5, false, true)}${opt(.62)}</i>`) },
  { name: 'release.dp.md', body: card(1, `${ln(.9)}<i class="dp-opts">${opt(.44, true, true)}${opt(.6)}${opt(.36)}${opt(.52)}</i><i class="dp-note"></i>`) + card(2, `<i class="dp-opts">${opt(.4)}${opt(.56, true)}</i>`) },
  { name: 'review.dp.md', body: card(1, marked) + card(2, `<i class="dp-pics">${pic(2, false, true)}${pic(0, true)}</i>`) },
];
