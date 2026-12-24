// Runs browser walks one after another and says how many passed. A walk that
// fails runs once more by itself, since a busy Mac can slow one past its waits.
//
//   node e2e/walks.mjs dp-web ask-edits     these walks
//   node e2e/walks.mjs 'dp-*' voice         every walk a pattern names
//   node e2e/walks.mjs --rest               every walk no row of tests/suites.json names
// With --list it only says which walks it would run.
import { execSync, spawn } from 'node:child_process';
import { readdirSync, readFileSync } from 'node:fs';
import { ROOT } from './harness.mjs';

const LIMIT_MS = 600_000;
const all = readdirSync(`${ROOT}/e2e`).filter(f => f.endsWith('-walk.mjs')).map(f => f.slice(0, -'-walk.mjs'.length)).sort();
const matching = pattern => all.filter(n => new RegExp(`^${pattern.replace(/\*/g, '.*')}$`).test(n));
function rest() {
  const rows = JSON.parse(readFileSync(`${ROOT}/tests/suites.json`, 'utf8')).suites;
  const named = rows.flatMap(r => /walks\.mjs (.*)/.exec(r.run)?.[1].split(/\s+/) ?? []).map(w => w.replace(/'/g, '')).filter(w => !w.startsWith('--'));
  const taken = new Set(named.flatMap(matching));
  return all.filter(n => !taken.has(n));
}

const asked = process.argv.slice(2), flags = asked.filter(a => a.startsWith('--')), patterns = asked.filter(a => !a.startsWith('--'));
const names = flags.includes('--rest') ? rest() : patterns.flatMap(p => { const m = matching(p); if (!m.length) { console.error(`no walk is called ${p}`); process.exit(2); } return m; });
if (!names.length) { console.error('name a walk, a pattern, or --rest'); process.exit(2); }
if (flags.includes('--list')) { console.log(names.join('\n')); process.exit(0); }
if (!process.env.BFB_BUILT) execSync('npm run -s build', { cwd: ROOT, stdio: 'inherit' });

const run = name => new Promise(done => {
  const child = spawn('node', [`e2e/${name}-walk.mjs`], { cwd: ROOT, env: { ...process.env, BFB_BUILT: '1' } });
  let said = '';
  for (const s of [child.stdout, child.stderr]) s.on('data', d => { said += d; });
  const late = setTimeout(() => { said += '\nFAIL it ran past its time limit'; child.kill(); }, LIMIT_MS);
  child.on('close', code => { clearTimeout(late); done({ ok: code === 0, said }); });
});

let passed = 0;
for (const name of names) {
  let r = await run(name);
  const again = !r.ok && names.length > 1;
  if (again) r = await run(name);
  if (r.ok) passed++;
  console.log(`${r.ok ? again ? 'ok, on the second run' : 'ok' : 'FAIL'}  ${name}`);
  if (!r.ok) console.log(r.said.split('\n').filter(l => /FAIL|Error:|✗|not ok/.test(l)).slice(0, 8).map(l => `      ${l.slice(0, 400)}`).join('\n'));
}
console.log(`${passed} of ${names.length} walks pass`);
if (passed < names.length) process.exitCode = 1;
