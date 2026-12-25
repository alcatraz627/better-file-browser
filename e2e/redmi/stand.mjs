// A throwaway bfb for a real phone: decision pages on 48106, folders and files on 48123, both passed to the phone
// over adb. It reads the built files live, so a rebuild shows after a reload. Its home folder, notes, goals, decision
// pages and Trash are made here, so nothing pressed on the phone reaches a real one.
//
//   node e2e/redmi/stand.mjs [DECISION-PAGE-FOLDER ...]     also serves copies of those pages; Ctrl+C ends it
import http from 'node:http';
import { spawn, spawnSync } from 'node:child_process';
import { chmodSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, extname, join } from 'node:path';
import { tmpdir } from 'node:os';
import { BUN, COMPOSER, ROOT, makeFixture, makeNotesDir } from '../harness.mjs';
import { phone } from './adb.mjs';

const tmp = mkdtempSync(join(tmpdir(), 'bfb-redmi-')), home = join(tmp, 'home'), pages = join(tmp, 'pages');
for (const d of [home, pages, join(tmp, 'goals'), join(tmp, 'repos'), join(pages, 'looks')]) mkdirSync(d, { recursive: true });

// A made-up page: two options with a wide and a tall picture each, light and dark, a drafted note, and a question in words.
const shots = o => ['wide', 'tall'].flatMap(s => ['light', 'dark'].map(t => `${o}-${s}-${t}.svg`));
for (const f of ['Rows', 'Cards'].flatMap(shots)) {
  const [w, h] = f.includes('wide') ? [1440, 900] : [780, 1690], [bg, ink] = f.includes('light') ? ['#f4f2ec', '#223'] : ['#1b2130', '#cdd6ea'];
  const lines = Array.from({ length: Math.floor(h / 44) - 2 }, (v, i) => `<text x="40" y="${110 + i * 44}" font-size="17">${f.split('-')[0]} line ${i + 1}: the harbour was quiet when the first boat came in</text>`).join('');
  writeFileSync(join(pages, 'looks', f), `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" fill="${ink}" font-family="sans-serif"><rect width="${w}" height="${h}" fill="${bg}"/><text x="40" y="60" font-size="34">${f}</text>${lines}</svg>`);
}
writeFileSync(join(pages, 'looks', 'config.json'), JSON.stringify({ title: 'Two looks', copyHeader: 'looks', intro: 'Pick a look, then a day.', decisions: [
  { id: 'D1', question: 'Which look?', context: 'Both show the same day.', note: 'My pick, Rows: more fits.', options: [{ code: 'a', label: 'Rows: one line each', rec: true, images: shots('Rows') }, { code: 'b', label: 'Cards: a box each, easier to hit', images: shots('Cards') }] },
  { id: 'D2', question: 'Which day?', options: [{ code: 'a', label: 'Today', rec: true }, { code: 'b', label: 'Friday' }] },
] }));
const slugs = ['looks'];
for (const from of process.argv.slice(2)) {
  const slug = basename(from);
  cpSync(from, join(pages, slug), { recursive: true, dereference: true });
  for (const f of ['.answer.json', '.draft.json', '.notify.json']) rmSync(join(pages, slug, f), { force: true });
  slugs.push(slug);
}

const TYPES = { '.js': 'text/javascript', '.json': 'application/json', '.html': 'text/html; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.css': 'text/css' };
http.createServer((req, res) => {
  const parts = [];
  req.on('data', c => parts.push(c));
  req.on('end', () => {
    const body = Buffer.concat(parts).toString(), p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const say = (code, out, type = 'application/json') => { res.writeHead(code, { 'content-type': type, 'cache-control': 'no-store' }); res.end(typeof out === 'string' || Buffer.isBuffer(out) ? out : JSON.stringify(out)); };
    if (p === '/dp-assets/dp-web.js') return say(200, readFileSync(join(ROOT, 'assets/dp-web/dp-web.js')), 'text/javascript');
    const m = /^\/dp\/([\w-]+)\/(.*)$/.exec(p), api = /^\/api\/dp-(\w+)\/([\w-]+)$/.exec(p);
    if (m && slugs.includes(m[1])) {
      if (!m[2]) return say(200, readFileSync(join(ROOT, 'assets/dp-web/index.html')), TYPES['.html']);
      const f = join(pages, m[1], m[2]);
      return !m[2].includes('..') && existsSync(f) ? say(200, readFileSync(f), TYPES[extname(f)] ?? 'application/octet-stream') : say(404, {});
    }
    if (api && slugs.includes(api[2])) {
      const dir = join(pages, api[2]);
      if (api[1] === 'compose') {
        const r = spawnSync(BUN, [COMPOSER, 'compose', join(dir, 'config.json')], { input: JSON.stringify(JSON.parse(body).state ?? null), encoding: 'utf8' });
        return say(r.status ? 500 : 200, { answer: r.stdout.trimEnd() });
      }
      if (api[1] === 'submit') {
        writeFileSync(join(dir, '.answer.json'), JSON.stringify({ answer: JSON.parse(body).answer, submitted_at: Math.floor(Date.now() / 1000) }));
        writeFileSync(join(dir, '.notify.json'), JSON.stringify({ state: 'requested', at: new Date().toISOString() }));
        return say(200, { ok: true, slug: api[2], routed: null });
      }
      if (api[1] === 'captures') {
        const r = spawnSync('python3', [join(ROOT, 'native/dp_captures.py')], { input: JSON.stringify({ ...JSON.parse(body), root: dir }), encoding: 'utf8', maxBuffer: 1 << 28, env: { ...process.env, BFB_TRASH_DIR: join(tmp, 'bin') } });
        return say(r.status ? 400 : 200, r.stdout);
      }
      if (api[1] === 'seen') return say(200, { ok: true });
    }
    say(404, { error: 'not served' });
  });
}).listen(48106, '127.0.0.1');

const fx = makeFixture(), notes = makeNotesDir(), seed = join(tmp, 'seed.json'), ipc = join(tmp, 'claude-ipc');
const words = 'The harbour was quiet when the first boat came in, and nobody on the wall had thought to bring a lamp. They waited for the bell, then for the second bell, and talked about the weather while the tide turned.';
for (let i = 0; i < 24; i++) writeFileSync(join(fx, `chapter-${i}-of-a-rather-long-name.md`), `# Chapter ${i}\n\n` + Array.from({ length: 14 }, (v, s) => `## Part ${s + 1}\n\n${words}\n`).join('\n'));
cpSync(join(pages, 'looks'), join(fx, 'photos'), { recursive: true });
rmSync(join(fx, 'photos', 'config.json'));
writeFileSync(ipc, '#!/bin/sh\nif [ "$1" = peers ]; then echo \'{"peers":[]}\'; fi\nexit 0\n');
chmodSync(ipc, 0o755);
writeFileSync(join(tmp, 'finder.json'), '[]');
writeFileSync(seed, JSON.stringify({ kv: { 'bfb-settings-v1': JSON.stringify({ editableFolders: [fx], notesRoot: notes }), 'bfb-saved-v1': JSON.stringify([{ path: fx + '/nested/', label: 'Saved on the Mac' }]) } }));
const web = spawn('python3', [join(ROOT, 'native/web_server.py'), '--port', '48123'], { stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env,
  HOME: home, BFB_PHONE_SEED: seed, BFB_CLAUDE_IPC: ipc, BFB_LAUNCHER: '/usr/bin/true', BFB_TRASH_DIR: join(tmp, 'bin'), BFB_CHAT_FILES: join(tmp, 'chat'), BFB_BACKUP_DIR: join(tmp, 'backups'),
  BFB_DP_REGISTRY: pages, BFB_DP_BIN: '/usr/bin/true', BFB_GOALS_DIR: join(tmp, 'goals'), BFB_DOCS_HOME: home, BFB_DIRECTIONS_ROOTS: join(tmp, 'repos'), BFB_FINDER_PLACES: join(tmp, 'finder.json') } });
const end = () => { web.kill(); rmSync(tmp, { recursive: true, force: true }); process.exit(0); };
process.on('SIGTERM', end); process.on('SIGINT', end);
for (const port of [48106, 48123]) phone('reverse', `tcp:${port}`, `tcp:${port}`);
console.log(slugs.map(s => `http://localhost:48106/dp/${s}/`).join('\n') + `\nhttp://localhost:48123${fx}/`);
