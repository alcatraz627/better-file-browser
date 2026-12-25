import { describe, it, expect } from 'vitest';
import { paintSide, pickNext, sideModel, type SideInput } from '../src/home-side';
import type { DpRow } from '../src/notes';

const NOW = 1_800_000_000_000, DAY = 86400_000;
const page = (slug: string, days: number, project: string, more: Partial<DpRow> = {}): DpRow =>
  ({ slug, path: `/reg/${slug}`, title: slug, items: 3, mtime: (NOW - days * DAY) / 1000, state: 'waiting', seen: true, origin: { project }, ...more });
const input = (o: Partial<SideInput> = {}): SideInput =>
  ({ here: '/u/code/app/', project: '/u/code/app', home: '/u', files: [], pages: [], repos: [], waiting: [], agentNotes: [], chats: [], recents: [], later: {}, ...o });

describe('Home in the sidebar', () => {
  it('puts this project’s page next, then one whose agent is still there, then the newest', () => {
    const mine = page('mine', 6, '~/code/app'), live = page('live', 3, '~/code/b', { reach: 'hot' }), fresh = page('fresh', 1, '~/code/c', { reach: 'absent' });
    expect(pickNext([fresh, live, mine], '/u/code/app', '/u', {}, NOW)?.slug).toBe('mine');
    expect(pickNext([fresh, live, mine], null, '/u', {}, NOW)?.slug).toBe('live');
    expect(pickNext([fresh, live, mine], '/u/code/app', '/u', { mine: NOW + 1, live: NOW + 1 }, NOW)?.slug).toBe('fresh');
    expect(pickNext([fresh], null, '/u', { fresh: NOW - 1 }, NOW)?.slug, 'a Later that has passed no longer holds it back').toBe('fresh');
  });
  it('groups the rest by project, says which one was put off, and only counts the old', () => {
    const m = sideModel(input({
      pages: [page('a', 1, '~/code/app'), page('b1', 2, '~/code/b'), page('b2', 5, '~/code/b'), page('old', 30, '~/code/b'), page('never', 50, '~/code/b', { state: 'never' })],
      repos: [{ path: '/u/code/c/docs/plan/DIRECTIONS.md', repo: 'c', mtime: (NOW - DAY) / 1000, onYou: 2, ready: 1, staleDays: null }],
      waiting: [{ kind: 'comment', key: 'k', title: 'plan.md', why: '1 open comment for you', path: '/u/code/c/docs/plan.md', since: NOW - 3 * DAY, faded: false }],
      later: { b1: NOW + DAY },
    }), false, NOW);
    expect(m.next?.page.slug).toBe('a');
    expect(m.groups.map(g => [g.project, g.rows.map(r => r.title)])).toEqual([['/u/code/c', ['Directions', 'plan.md']], ['/u/code/b', ['b1', 'b2']]]);
    expect(m.groups[1].rows[0].why).toBe('3 questions · tomorrow');
    expect([m.waitingCount, m.older]).toEqual([4, 2]);
  });
  it('puts a note an agent left under Pick up, where nothing waits on you', () => {
    const i = input({ agentNotes: [{ kind: 'agent', key: 'agent:n.md', title: 'Found a leak', why: 'from claude-1', path: '/u/Notes/n.md', since: NOW, faded: false }], recents: [{ path: '/u/Notes/n.md', ts: NOW }] });
    const html = paintSide(sideModel(i, false, NOW), i, new Set(), new Set(), '');
    expect(html).toMatch(/Nothing waits on you/);
    const failed = paintSide(sideModel(i, false, NOW), i, new Set(), new Set(), 'No answer');
    expect(failed, 'a list that could not be read never says nothing waits').not.toMatch(/Nothing waits on you/);
    expect(failed).toMatch(/could not be listed[\s\S]*No answer[\s\S]*data-a="retry"/);
    expect(html).not.toMatch(/data-grp="waiting"/);
    expect(html.split('/u/Notes/n.md"').length - 1, 'listed once, though it was also opened lately').toBe(1);
  });
  it('leaves out the place on screen and what is already listed, and old chats from elsewhere', () => {
    const f = (p: string, d: number) => ({ path: p, mtime: (NOW - d * DAY) / 1000, project: '/u/code/app' });
    const chat = (id: string, subject: string, d: number) => ({ subject, chat: { id, at: NOW - d * DAY, title: id, turns: [] } });
    const dirs = { path: '/u/code/app/DIRECTIONS.md', repo: 'app', mtime: 1, onYou: 0, ready: 2, staleDays: null };
    const m = sideModel(input({
      files: [f('/u/code/app/DIRECTIONS.md', 0), f('/u/code/app/a.md', 1)], repos: [dirs],
      recents: [{ path: '/u/code/app/', ts: NOW }, { path: '/u/code/app/a.md', ts: NOW }, { path: '/u/x/', ts: NOW }],
      chats: [chat('mine-old', '/u/code/app/z.md', 20), chat('other-old', '/u/y.md', 20), chat('other-new', '/u/y.md', 1)],
    }), false, NOW);
    expect(m.files.map(x => x.path)).toEqual(['/u/code/app/a.md']);
    expect(m.directions).toBe(dirs);
    expect(m.recents.map(r => r.path)).toEqual(['/u/x/']);
    expect(m.chats.map(c => c.chat.id)).toEqual(['mine-old', 'other-new']);
    expect(m.moreChats).toBe(1);
  });
});
