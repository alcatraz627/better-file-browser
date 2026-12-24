// gcc's own answer composer and parser, run over a walk's copy of a decision
// page. It lives here and not in a walk's scratch folder because bun reads
// every folder above the script it starts, and the Mac's temporary folder can
// hold a hundred thousand entries.
//
//   bun dp-composer.ts compose CONFIG     picks as JSON on stdin, the answer's text out
//   bun dp-composer.ts parse CONFIG       an answer's text on stdin, its picks as JSON out
//   bun dp-composer.ts ready REGISTRY OUT every sent answer in REGISTRY parsed once, to OUT/<page>.json
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

const { compose, parse } = await import(join(homedir(), '.claude/scripts/decision-page/dp-core.ts'));
const [verb, from, out] = process.argv.slice(2);
const read = (file: string) => JSON.parse(readFileSync(file, 'utf8'));

if (verb === 'ready') {
  mkdirSync(out, { recursive: true });
  for (const slug of readdirSync(from)) {
    const sent = join(from, slug, '.answer.json');
    if (existsSync(sent)) writeFileSync(join(out, `${slug}.json`), JSON.stringify(parse(String(read(sent).answer ?? ''), read(join(from, slug, 'config.json')))));
  }
} else {
  const input = (await Bun.stdin.text()).trim();
  console.log(verb === 'compose' ? compose(read(from), input ? JSON.parse(input) : null) : JSON.stringify(parse(input, read(from))));
}
