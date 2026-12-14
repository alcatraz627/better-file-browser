// Which file an import means. Given the file you are in and the name in its
// import line, this finds the file on disk: a neighbour, a tsconfig alias, an
// installed package's types, or a Python module. It only reads folders and the
// few config files that decide, and remembers folders it has read.
import { codeLang, scan, type Def } from './symbols';

export interface Files {
  text(path: string): Promise<string | null>;
  /** The names in a folder, folders with a trailing slash; null when there is no such folder. */
  list(dir: string): Promise<string[] | null>;
}
export interface Found { path: string; def: Def | null; text: string }

const dirOf = (p: string) => p.slice(0, p.lastIndexOf('/') + 1);
/** "/a/b/" with "../c" is "/a/c". */
export function join(dir: string, rel: string): string {
  const out: string[] = [];
  for (const part of (rel.startsWith('/') ? rel : dir + '/' + rel).split('/')) {
    if (part === '..') out.pop(); else if (part && part !== '.') out.push(part);
  }
  return '/' + out.join('/');
}
const ups = (from: string): string[] => {
  const out: string[] = [];
  for (let d = dirOf(from); ; d = dirOf(d.slice(0, -1))) { out.push(d); if (d === '/' || d === '') return out; }
};
const JS_ENDS = ['.ts', '.tsx', '.d.ts', '.mts', '.cts', '.js', '.jsx', '.mjs', '.cjs', '.vue', '.json'];

/** JSON with comments and trailing commas, as tsconfig files are written. */
export function readJsonc(text: string): Record<string, unknown> | null {
  const bare = text.replace(/("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (_all, str: string | undefined) => str ?? '').replace(/,(\s*[}\]])/g, '$1');
  try { const v = JSON.parse(bare); return v && typeof v === 'object' ? v : null; } catch { return null; }
}

export function modulePaths(files: Files) {
  const folders = new Map<string, Promise<Set<string> | null>>();
  const names = (dir: string) => {
    const key = dir.replace(/\/?$/, '/');
    if (!folders.has(key)) folders.set(key, files.list(key).then(l => l && new Set(l)));
    return folders.get(key)!;
  };
  const isFile = async (p: string) => !!(await names(dirOf(p)))?.has(p.slice(p.lastIndexOf('/') + 1));
  const isDir = async (p: string) => { const q = p.replace(/\/$/, ''); return !!(await names(dirOf(q)))?.has(q.slice(q.lastIndexOf('/') + 1) + '/'); };
  const first = async (paths: string[]) => { for (const p of paths) if (await isFile(p)) return p; return null; };

  /** The file a JS path without its ending means: itself, an ending added, the .ts behind a written .js, or a folder's index. */
  async function jsFile(p: string): Promise<string | null> {
    const swapped = /\.(m|c)?jsx?$/.test(p) ? [p.replace(/\.(m|c)?js(x?)$/, '.$1ts$2'), p.replace(/\.(m|c)?jsx?$/, '.d.$1ts')] : [];
    return await first([...swapped, ...(/\.\w+$/.test(p) ? [p] : []), ...JS_ENDS.map(e => p + e)]) ?? (await isDir(p) ? first(JS_ENDS.slice(0, 9).map(e => `${p}/index${e}`)) : null);
  }

  async function aliased(from: string, spec: string): Promise<string | null> {
    for (const d of ups(from)) {
      const own = await names(d);
      const cfg = ['tsconfig.json', 'jsconfig.json'].find(n => own?.has(n));
      if (!cfg) continue;
      let path = d + cfg;
      for (let hop = 0; hop < 3 && path; hop++) {
        const json = readJsonc(await files.text(path) ?? '');
        const o = json?.compilerOptions as { baseUrl?: string; paths?: Record<string, string[]> } | undefined;
        const base = join(dirOf(path), o?.baseUrl ?? '.');
        for (const [key, to] of Object.entries(o?.paths ?? {})) {
          const [head, tail = ''] = key.split('*');
          const fits = key.includes('*') ? spec.startsWith(head) && spec.endsWith(tail) && spec.length >= key.length - 1 : spec === key;
          if (!fits) continue;
          const rest = key.includes('*') ? spec.slice(head.length, spec.length - tail.length) : '';
          for (const t of to) { const hit = await jsFile(join(base, t.replace('*', rest))); if (hit) return hit; }
        }
        if (o?.baseUrl) { const hit = await jsFile(join(base, spec)); if (hit) return hit; }
        const up = json?.extends;
        path = typeof up === 'string' && up.startsWith('.') ? join(dirOf(path), /\.json$/.test(up) ? up : up + '.json') : '';
      }
      return null;
    }
    return null;
  }

  // What a package's "exports" names for one path, types before code.
  function exported(exp: unknown, sub: string): string[] {
    const flat = (v: unknown): string[] => typeof v === 'string' ? [v] : Array.isArray(v) ? v.flatMap(flat)
      : v && typeof v === 'object' ? ['types', 'import', 'module', 'default', 'require', 'node'].flatMap(k => flat((v as Record<string, unknown>)[k])) : [];
    if (!exp || typeof exp !== 'object') return sub === '.' ? flat(exp) : [];
    const map = exp as Record<string, unknown>;
    if (!Object.keys(map).some(k => k.startsWith('.'))) return sub === '.' ? flat(map) : [];
    if (map[sub]) return flat(map[sub]);
    for (const [k, v] of Object.entries(map)) {
      const [head, tail] = k.split('*');
      if (tail !== undefined && sub.startsWith(head) && sub.endsWith(tail)) return flat(v).map(x => x.replace('*', sub.slice(head.length, sub.length - tail.length)));
    }
    return [];
  }
  async function packaged(from: string, spec: string): Promise<string | null> {
    const bare = spec.replace(/^node:/, '');
    const parts = bare.split('/'), pkg = parts.splice(0, bare.startsWith('@') ? 2 : 1).join('/'), sub = parts.join('/');
    for (const d of ups(from)) {
      if (!(await names(d))?.has('node_modules/')) continue;
      const at = `${d}node_modules/${pkg}`;
      if (!spec.startsWith('node:') && await isDir(at)) {
        const json = readJsonc(await files.text(`${at}/package.json`) ?? '') as { exports?: unknown; types?: string; typings?: string; module?: string; main?: string } | null;
        const tries = [...(!sub ? [json?.types, json?.typings].filter((x): x is string => !!x) : []), ...exported(json?.exports, sub ? './' + sub : '.'), ...(sub ? [sub] : [json?.module, json?.main, 'index'].filter((x): x is string => !!x))];
        // A package with no types of its own often has them beside it.
        const hits: string[] = [];
        for (const t of tries) { const hit = await jsFile(join(at, t)); if (hit) hits.push(hit); }
        const typed = hits.find(h => /\.[mc]?tsx?$/.test(h));
        if (typed) return typed;
        const types = await jsFile(`${d}node_modules/@types/${pkg.replace(/^@(.+)\/(.+)$/, '$1__$2')}/${sub || 'index'}`);
        return types ?? hits[0] ?? null;
      }
      const types = await jsFile(`${d}node_modules/@types/${pkg}/${sub || 'index'}`) ?? await jsFile(`${d}node_modules/@types/node/${bare}`);
      if (types) return types;
    }
    return null;
  }

  async function pyFile(from: string, module: string): Promise<string | null> {
    const dots = /^\.*/.exec(module)![0].length, rest = module.slice(dots).split('.').filter(Boolean).join('/');
    const at = async (root: string) => first(rest ? [`${join(root, rest)}.py`, `${join(root, rest)}/__init__.py`, `${join(root, rest)}.pyi`, `${join(root, rest)}/__init__.pyi`] : [join(root, '__init__.py')]);
    if (dots) return at(join(dirOf(from), '../'.repeat(dots - 1)));
    for (const d of ups(from)) {
      const hit = await at(d) ?? (await isDir(`${d}src`) ? await at(`${d}src`) : null);
      if (hit) return hit;
      for (const v of ['.venv', 'venv', 'env']) {
        if (!(await isDir(`${d}${v}`))) continue;
        for (const py of await names(`${d}${v}/lib`) ?? []) if (py.startsWith('python')) { const site = await at(`${d}${v}/lib/${py}site-packages`); if (site) return site; }
      }
      // A project's own top is as far as a module can sit.
      if ((await names(d))?.has('.git/')) return null;
    }
    return null;
  }

  /** The file an import names, or null. */
  async function resolve(from: string, module: string): Promise<string | null> {
    if (codeLang(from.split('.').pop()!) === 'py') return pyFile(from, module);
    if (/^\.{0,2}\//.test(module) || module === '.' || module === '..') return jsFile(join(dirOf(from), module));
    return await aliased(from, module) ?? packaged(from, module);
  }

  /**
   * Where an imported name is really defined: its file, followed through files
   * that only pass it on, five deep. `def` is null when the file is found but
   * the name in it is not.
   */
  async function find(from: string, module: string, orig: string, hops = 5, been = new Set<string>()): Promise<Found | null> {
    const path = await resolve(from, module);
    if (!path || been.has(path + orig)) return null;
    been.add(path + orig);
    const text = await files.text(path);
    if (text === null) return null;
    const s = scan(text, path.split('.').pop()!);
    if (!s || orig === '*') return { path, def: null, text };
    const name = s.exportedAs[orig] ?? orig;
    const def = s.defs.find(d => d.name === name && d.top) ?? s.defs.find(d => d.name === name && !d.owner && d.kind !== 'param' && d.kind !== 'local');
    if (def) return { path, def, text };
    if (hops > 0) {
      const passed = s.reexports.filter(r => r.name === orig && r.name !== '*').map(r => ({ module: r.module, orig: r.orig }));
      const imported = s.imports.filter(i => i.name === name).map(i => ({ module: i.module, orig: i.orig }));
      const stars = s.reexports.filter(r => r.name === '*').map(r => ({ module: r.module, orig }));
      for (const next of [...passed, ...imported, ...(orig === 'default' ? [] : stars)]) {
        const hit = await find(path, next.module, next.orig, hops - 1, been);
        if (hit?.def || (hit && next.orig === '*')) return hit;
      }
    }
    // "from pkg import mod": the name is a file of its own.
    if (codeLang(path.split('.').pop()!) === 'py' && /__init__\.pyi?$/.test(path)) {
      const own = await first([`${dirOf(path)}${orig}.py`, `${dirOf(path)}${orig}/__init__.py`]);
      if (own) return { path: own, def: null, text: await files.text(own) ?? '' };
    }
    return { path, def: null, text };
  }
  return { resolve, find };
}
