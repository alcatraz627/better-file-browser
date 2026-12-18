import { describe, it, expect } from 'vitest';
import {
  EMPTY, openTab, openFrom, parentOf, retargetTabs, closeTab, closeOthers, activate, togglePin, step, moveTab, labelFor, kindOf, isTabState, normalize,
  isStale, insertTab, displayLabels, splitLabel, closeToRight, distinctKeeps, restoreClosed, type RecoveryEntry, joinStrips, dragRange, dropIndex } from '../src/tabs';
import { wheelStepper, stepIndex, sideways, NOTCH, GAP } from '../src/strip-wheel';
import { recentRows, agoText } from '../src/recent-menu';

describe('tabs', () => {
  it('opens a tab after the active one and activates it; reopening focuses instead of duplicating', () => {
    let s = openTab(EMPTY, '/a/');
    s = openTab(s, '/b/');
    const first = s.list[0].id;
    s = activate(s, first);
    s = openTab(s, '/c/');
    expect(s.list.map(t => t.path)).toEqual(['/a/', '/c/', '/b/']);
    expect(s.list.find(t => t.id === s.active)?.path).toBe('/c/');
    const again = openTab(s, '/a/');
    expect(again.list.length).toBe(3);
    expect(again.list.find(t => t.id === again.active)?.path).toBe('/a/');
  });

  it('closing the active tab activates the neighbour, closing the last leaves none', () => {
    let s = openTab(openTab(openTab(EMPTY, '/a/'), '/b/'), '/c/');
    const c = s.active!;
    s = closeTab(s, c);
    expect(s.list.find(t => t.id === s.active)?.path).toBe('/b/');
    s = closeTab(s, s.list[0].id);
    s = closeTab(s, s.list[0].id);
    expect(s).toEqual({ list: [], active: null });
    expect(closeTab(s, 'nope')).toBe(s);
  });

  it('steps with wrap-around', () => {
    const s = openTab(openTab(EMPTY, '/a/'), '/b/');
    expect(step(s, 1)?.path).toBe('/a/');
    expect(step(s, -1)?.path).toBe('/a/');
    expect(step(EMPTY, 1)).toBeNull();
  });

  it('moves a tab and labels a path by its last segment', () => {
    const s = openTab(openTab(EMPTY, '/a/'), '/b/x y/');
    const moved = moveTab(s, s.list[1].id, s.list[0].id);
    expect(moved.list.map(t => t.label)).toEqual(['x y', 'a']);
    expect(labelFor('/')).toBe('/');
  });

  it('validates a stored record and fills in kind and pin for an older one', () => {
    expect(isTabState({ list: [], active: null })).toBe(true);
    expect(isTabState({ list: [{ id: 1 }], active: null })).toBe(false);
    expect(isTabState(null)).toBe(false);
    const old = normalize({ list: [{ id: 'a', path: '/a/' } as never, { id: 'b', path: '/b/x.md' } as never], active: 'a' });
    expect(old.list.map(t => [t.kind, t.pinned, t.label])).toEqual([['folder', false, 'a'], ['file', false, 'x.md']]);
  });

  it('a background open adds the tab after the active one without activating it', () => {
    let s = openTab(openTab(EMPTY, '/a/'), '/b/');
    s = activate(s, s.list[0].id);
    s = openTab(s, '/c/', true);
    expect(s.list.map(t => t.label)).toEqual(['a', 'c', 'b']);
    expect(s.list.find(t => t.id === s.active)?.label).toBe('a');
    expect(openTab(s, '/b/', true)).toBe(s);
  });

  it('a file path opens as a file tab', () => {
    expect(kindOf('/a/')).toBe('folder');
    expect(kindOf('/a/notes.md')).toBe('file');
    const s = openTab(EMPTY, '/a/notes.md');
    expect(s.list[0]).toMatchObject({ kind: 'file', label: 'notes.md', pinned: false });
  });

  it('pinned tabs sit first; new tabs never land inside the pinned block', () => {
    let s = openTab(openTab(openTab(EMPTY, '/a/'), '/b/'), '/c/');
    const c = s.list[2].id;
    s = togglePin(s, c);
    expect(s.list.map(t => t.label)).toEqual(['c', 'a', 'b']);
    expect(s.list[0].pinned).toBe(true);
    s = activate(s, c);
    s = openTab(s, '/d/');
    expect(s.list.map(t => t.label)).toEqual(['c', 'd', 'a', 'b']);
    s = togglePin(s, c);
    expect(s.list.map(t => t.pinned)).toEqual([false, false, false, false]);
    expect(s.list[0].label).toBe('c');
  });

  it('drag never crosses the pinned boundary', () => {
    let s = openTab(openTab(EMPTY, '/a/'), '/b/');
    s = togglePin(s, s.list[0].id);
    expect(moveTab(s, s.list[1].id, s.list[0].id)).toBe(s);
  });

  it('close others keeps pinned tabs and the one named', () => {
    let s = openTab(openTab(openTab(EMPTY, '/a/'), '/b/'), '/c/');
    s = togglePin(s, s.list[0].id);
    const b = s.list.find(t => t.label === 'b')!.id;
    s = closeOthers(s, b);
    expect(s.list.map(t => t.label)).toEqual(['a', 'b']);
    expect(s.active).toBe(b);
    expect(closeOthers(s, 'nope')).toBe(s);
  });

  it('reinserts a closed tab at its old index, never inside the pinned block or twice', () => {
    let s = openTab(openTab(openTab(EMPTY, '/a/'), '/b/'), '/c/');
    const b = s.list[1];
    s = closeTab(s, b.id);
    s = togglePin(s, s.list[0].id);
    s = insertTab(s, b, 0);
    expect(s.list.map(t => t.label)).toEqual(['a', 'b', 'c']);
    expect(insertTab(s, b, 0)).toBe(s);
  });

  it('shows the folder on labels that collide', () => {
    const s = openTab(openTab(openTab(EMPTY, '/x/docs/readme.md'), '/y/readme.md'), '/z/');
    expect(displayLabels(s.list)).toEqual(['docs/readme.md', 'y/readme.md', 'z']);
  });

  it('splits long labels for middle truncation, keeping the end whole', () => {
    // Short labels stay whole (no tail span).
    expect(splitLabel('readme.md')).toEqual({ head: 'readme.md', tail: '' });
    // A long file name keeps its extension; a long folder name keeps its start.
    const { head, tail } = splitLabel('components/very-long-name.tsx');
    expect(tail).toBe('.tsx');
    expect(splitLabel('photos-from-trip')).toEqual({ head: 'photos-from-trip', tail: '' });
    expect(head + tail).toBe('components/very-long-name.tsx');
    // The disambiguating folder prefix stays at the head's start.
    expect(head.startsWith('components/')).toBe(true);
  });

  it('a closed strip expires after a day or when empty', () => {
    const at = 1_000_000;
    const strip = (label: string): RecoveryEntry['state'] => openTab(EMPTY, `/${label}/`);
    const entries: Record<string, RecoveryEntry> = {
      live:  { state: strip('live'),  at: at - 10, closed: false },
      empty: { state: EMPTY, at: at - 1, closed: true },
      stale: { state: strip('stale'), at: at - 25 * 3600e3, closed: true },
    };
    expect(isStale(entries.stale, at)).toBe(true);
    expect(isStale(entries.empty, at)).toBe(true);
    expect(isStale(entries.live, at)).toBe(false);
  });
});

describe('crowded strips', () => {
  it('keeps the end that tells similar names apart', () => {
    const names = ['quarterly-report-final-001.csv', 'quarterly-report-final-002.csv', 'readme-for-the-team.md'];
    const keeps = distinctKeeps(names);
    const shown = names.map((n, i) => { const { tail } = splitLabel(n, keeps[i]); return tail; });
    expect(new Set(shown.slice(0, 2)).size).toBe(2);
    expect(keeps[2]).toBe(0);
  });

  it('tells apart names that differ far from their end, in a short tail', () => {
    const names = ['2026-01-meeting-notes-final.md', '2026-02-meeting-notes-final.md'];
    const keeps = distinctKeeps(names);
    const shown = names.map((n, i) => splitLabel(n, keeps[i]).tail);
    expect(new Set(shown).size).toBe(2);
    shown.forEach(t => { expect(t.length).toBeLessThanOrEqual(14); expect(t.endsWith('.md')).toBe(true); });
  });

  it('undo after Close others puts every tab back in order and the active tab back too', () => {
    const s = activate(openTab(openTab(openTab(openTab(EMPTY, '/a'), '/b'), '/c'), '/d'), '');
    const was = { ...s, active: s.list[1].id };
    const next = closeOthers(was, was.list[3].id);
    expect(next.active).toBe(was.list[3].id);
    const gone = was.list.map((t, index) => ({ t, index })).filter(x => !next.list.some(n => n.id === x.t.id));
    const back = restoreClosed(next, gone, was.active);
    expect(back.list.map(t => t.path)).toEqual(['/a', '/b', '/c', '/d']);
    expect(back.active).toBe(was.list[1].id);
  });

  it('closes everything right of a tab but never a pinned tab', () => {
    let s = openTab(openTab(openTab(openTab(EMPTY, '/a'), '/b'), '/c'), '/d');
    s = togglePin(s, s.list[3].id);
    const b = s.list.find(t => t.path === '/b')!;
    const out = closeToRight(s, b.id);
    expect(out.list.map(t => t.path).sort()).toEqual(['/a', '/b', '/d']);
  });
  it('restoring a closed strip leaves open tabs as they are, and names only the tabs it added', () => {
    const t = (id: string, path: string, pinned = false) => ({ id, path, kind: 'file' as const, label: path, pinned });
    const open = { list: [t('pin', '/b', true), t('live', '/a', true)], active: 'live' };
    const { state, added } = joinStrips(open, { list: [t('old', '/a'), t('old2', '/c'), t('pin', '/d')], active: 'old' });
    expect(state.list.slice(0, 2)).toEqual(open.list);
    expect(state.list.map(x => x.path)).toEqual(['/b', '/a', '/c', '/d']);
    expect(new Set(state.list.map(x => x.id)).size).toBe(4);
    let back = state;
    for (const id of added) back = closeTab(back, id);
    expect(back.list).toEqual(open.list);
  });
});

describe('tabs opened from links', () => {
  const up = (s: ReturnType<typeof openTab>, p: string) => parentOf(s, p)?.path ?? null;
  const paths = (s: ReturnType<typeof openTab>) => s.list.map(t => t.path).join(' ');
  // a opened b and c; b opened d. z was there before.
  const tree = () => {
    let s = openTab(openTab(EMPTY, 'a'), 'z');
    s = openFrom(s, 'a', 'b'); s = openFrom(s, 'a', 'c', '#x');
    return openFrom(s, 'b', 'd');
  };
  it('go after their siblings, under the page they came from, and leave the active tab alone', () => {
    const s = tree();
    expect(s.list.find(t => t.id === s.active)?.path).toBe('z');
    expect(paths(s)).toBe('a b d c z');
    expect([up(s, 'b'), up(s, 'c'), up(s, 'd'), up(s, 'a'), up(s, 'z')]).toEqual(['a', 'a', 'b', null, null]);
    expect(s.list.find(t => t.path === 'c')?.spot).toBe('#x');
  });
  it('never go round in a circle, and an open tab goes back to the page whose link was used last', () => {
    let s = openFrom(tree(), 'd', 'a');   // a link back up
    expect(up(s, 'a')).toBeNull();
    s = openFrom(s, 'c', 'd');
    expect([up(s, 'd'), up(s, 'c'), up(s, 'a')]).toEqual(['c', 'a', null]);
    expect(paths(s)).toBe('a b d c z');
  });
  it('pass to the page above when theirs closes, and closing one lands on its parent', () => {
    const s = tree(), id = (p: string) => s.list.find(t => t.path === p)!.id;
    expect(up(closeTab(s, id('b')), 'd')).toBe('a');
    const shut = closeTab(activate(s, id('d')), id('d'));
    expect(shut.list.find(t => t.id === shut.active)?.path).toBe('b');
    expect(up(closeOthers(s, id('d')), 'd')).toBeNull();
    expect(up(retargetTabs(s, 'b', 'b2'), 'd')).toBe('b2');
  });
});

describe('dragging a tab', () => {
  const pinned = (() => { let t = openTab(openTab(openTab(openTab(EMPTY, '/a'), '/b'), '/c'), '/d'); t = togglePin(t, t.list[0].id); return togglePin(t, t.list[1].id); })();
  it('may go only to the places in its own block, pinned or not', () => {
    expect(dragRange(pinned, pinned.list[0].id)).toEqual([0, 1]);
    expect(dragRange(pinned, pinned.list[3].id)).toEqual([2, 3]);
    expect(dragRange(pinned, 'nope')[1]).toBeLessThan(dragRange(pinned, 'nope')[0]);
  });
  it('lands on the place whose tab it is nearest, inside the range it is given', () => {
    const centers = [50, 150, 250, 350];
    expect(dropIndex(centers, 0, 3, 40)).toBe(0);
    expect(dropIndex(centers, 0, 3, 210)).toBe(2);
    expect(dropIndex(centers, 2, 3, 20)).toBe(2);
    expect(dropIndex(centers, 0, 1, 900)).toBe(1);
  });
});

describe('the wheel over the strip', () => {
  const feed = (st: ReturnType<typeof wheelStepper>, dy: number, at: number, mode = 0) => st({ dx: 0, dy, mode, at });
  it('takes one step for a notch of a mouse wheel, whatever the notch is worth', () => {
    const st = wheelStepper();
    expect([feed(st, 100, 1000), feed(st, -120, 1000 + GAP + 1)]).toEqual([1, -1]);
    expect(feed(wheelStepper(), 3, 5, 1)).toBe(1);
  });
  it('adds a trackpad\'s small movements up to a notch, and waits a moment between steps', () => {
    const st = wheelStepper();
    const got: number[] = [];
    for (let i = 0; i < 12; i++) got.push(feed(st, 12, 2000 + i * 10));
    // The notch is travelled at the fourth movement; the next step waits for the gap, though the notch is travelled again by then.
    expect(got).toEqual([0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0]);
    expect(NOTCH).toBe(40);
  });
  it('wraps at both ends, and leaves a mostly sideways gesture to scroll the strip', () => {
    expect([stepIndex(2, 1, 3), stepIndex(0, -1, 3), stepIndex(-1, 1, 4), stepIndex(4, -1, 4)]).toEqual([0, 2, 0, 3]);
    expect(sideways({ deltaX: 30, deltaY: 5 })).toBe(true);
    expect(sideways({ deltaX: 3, deltaY: 30 })).toBe(false);
  });
});

describe('recent pages', () => {
  const at = 1_000_000_000;
  it('says how long ago in the shortest words', () => {
    expect([30, 90, 3 * 3600, 2 * 86400, 20 * 86400].map(s => agoText(at - s * 1000, at))).toEqual(['now', '1m', '3h', '2d', '2w']);
  });
  it('lists the newest twenty, once each, without the page you are on, with the folder in grey', () => {
    const list = Array.from({ length: 30 }, (_, i) => ({ path: `/Users/me/work/file-${i}.md`, ts: at - i * 60_000 }));
    list.splice(1, 0, { path: '/Users/me/work/file-0.md', ts: at - 5 }, { path: '/Users/me/Code/app/', ts: at - 90_000 });
    const rows = recentRows(list, '/Users/me/work/file-2.md', '/Users/me', at);
    expect(rows).toHaveLength(20);
    expect(rows.map(r => r.path)).not.toContain('/Users/me/work/file-2.md');
    expect(new Set(rows.map(r => r.path)).size).toBe(20);
    expect(rows[0]).toEqual({ path: '/Users/me/work/file-0.md', name: 'file-0.md', folder: '~/work', ago: 'now' });
    expect(rows.find(r => r.path.endsWith('app/'))).toMatchObject({ name: 'app', folder: '~/Code' });
  });
});
