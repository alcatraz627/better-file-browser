// What the chat may change without asking again. A rule covers one file or one
// folder, until a time, until this tab closes, or for good. The person makes
// one while saving a change, or in Settings, AI; a model can only ask for one.
// A change no rule covers waits for its Save.
import type { RuleFor } from './ask-edits';
import { jsonPref } from './storage';

/** `until` is a time, 'tab' for as long as this tab lives, or null for good. */
export interface EditRule { path: string; folder: boolean; until: number | 'tab' | null }

const isRule = (r: unknown): r is EditRule => {
  const x = r as EditRule | null;
  return !!x && typeof x.path === 'string' && x.path.startsWith('/') && typeof x.folder === 'boolean' && (x.until === null || x.until === 'tab' || Number.isFinite(x.until));
};
const isList = (v: unknown) => Array.isArray(v) && v.every(isRule);
const kept = jsonPref<EditRule[]>('bfb-ask-rules-v1', [], isList);
const here = jsonPref<EditRule[]>('bfb-ask-rules-tab-v1', [], isList, 'tab');
const alive = (r: EditRule, now: number) => typeof r.until !== 'number' || r.until > now;

/** Every rule in force, by path. */
export const editRules = (now = Date.now()): EditRule[] =>
  [...kept.get(), ...here.get()].filter(r => alive(r, now)).sort((a, b) => a.path.localeCompare(b.path));

const same = (a: EditRule, b: { path: string; folder: boolean }) => a.path === b.path && a.folder === b.folder;
export function dropRule(rule: { path: string; folder: boolean }): void {
  for (const pref of [kept, here]) pref.set(pref.get().filter(r => !same(r, rule) && alive(r, Date.now())));
}
const HOUR = 3_600_000;
/** Allow a file or a folder for a while, in place of any rule it had. */
export function addRule(path: string, folder: boolean, time: RuleFor, now = Date.now()): EditRule {
  const rule: EditRule = { path, folder, until: time === 'always' ? null : time === 'session' ? 'tab' : now + (time === '1h' ? HOUR : 24 * HOUR) };
  dropRule(rule);
  const pref = rule.until === 'tab' ? here : kept;
  pref.set([...pref.get(), rule]);
  return rule;
}
export const onRulesChange = (fn: () => void): void => kept.onChange(fn);

/** Whether a rule reaches a path. A folder's rule leaves out hidden files and folders inside it, such as .git and .env. */
export function reaches(rule: EditRule, path: string): boolean {
  if (!rule.folder) return rule.path === path;
  const top = rule.path.replace(/\/*$/, '/');
  return path.startsWith(top) && !path.slice(top.length).split('/').some(s => s.startsWith('.'));
}
export const ruleFor = (path: string): EditRule | undefined => editRules().find(r => reaches(r, path));

/** How long a rule lasts, in a word or two. */
export function untilText(r: EditRule, now = Date.now()): string {
  if (r.until === null) return 'always';
  if (r.until === 'tab') return 'this session';
  const left = Math.max(1, Math.round((r.until - now) / 60_000));
  return left < 90 ? `${left} min left` : `${Math.round(left / 60)} h left`;
}
