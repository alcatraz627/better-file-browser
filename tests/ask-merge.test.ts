import { describe, it, expect } from 'vitest';
import { mergeAskStores, mergeAskHistory } from '../src/ask-merge';

const chat = (id: string, at: number, n = 1) => ({ id, at, title: id, turns: Array.from({ length: n }, (_, i) => ({ at: at - i, q: `q${i}` })) });

describe('mergeAskStores', () => {
  it('keeps a chat asked on the phone beside the Mac copy', () => {
    const mac = { '/a': [chat('m1', 100)] };
    const phone = { '/a': [chat('p1', 200)], '/b': [chat('p2', 50)] };
    const out = mergeAskStores(mac, phone);
    expect(out['/a'].map(c => c.id)).toEqual(['p1', 'm1']);
    expect(out['/b'].map(c => c.id)).toEqual(['p2']);
  });
  it('the same chat keeps the copy with more turns', () => {
    const out = mergeAskStores({ '/a': [chat('c', 100, 1)] }, { '/a': [chat('c', 100, 3)] });
    expect(out['/a']).toHaveLength(1);
    expect(out['/a'][0].turns).toHaveLength(3);
  });
  it('the chat keeps the later time of the two', () => {
    const out = mergeAskStores({ '/a': [chat('c', 100)] }, { '/a': [chat('c', 300)] });
    expect(out['/a'][0].at).toBe(300);
  });
  it('an answered copy beats one still waiting, and the last title given stays', () => {
    const wait = { ...chat('c', 100), title: 'Mine', namedAt: 9, turns: [{ at: 100, q: 'q0', pending: true }] };
    for (const [a, b] of [[wait, chat('c', 100)], [chat('c', 100), wait]]) {
      const c = mergeAskStores({ '/a': [a] }, { '/a': [b] })['/a'][0];
      expect(c).toMatchObject({ title: 'Mine', turns: [{ at: 100, q: 'q0' }] });
      expect(c.turns[0].pending).toBeUndefined();
    }
  });
  it('a question taken back stays away, unless that was undone later', () => {
    const c = (more: object, ...at: number[]) => ({ '/a': [{ id: 'c', at: 9, title: 'c', turns: at.map(n => ({ at: n, q: `q${n}`, a: 'yes' })), ...more }] });
    const turns = (a: object, b: object) => mergeAskStores(a, b)['/a'][0].turns.map(t => t.at);
    expect(turns(c({ gone: { 1: 50 } }, 2), c({}, 1))).toEqual([2]);
    expect(turns(c({}, 1), c({ gone: { 1: 50 } }, 2))).toEqual([2]);
    expect(turns(c({ gone: { 1: 50 } }, 2), c({ gone: { 1: -60, 2: 60 } }, 1))).toEqual([1]);
    expect(mergeAskStores(c({ star: true, starAt: 5 }, 1), c({ star: false, starAt: 9 }, 1))['/a'][0].star).toBe(false);
  });
  it('survives a missing or broken copy', () => {
    expect(mergeAskStores(undefined, { '/a': [chat('c', 1)] })['/a']).toHaveLength(1);
    expect(mergeAskStores({ '/a': [chat('c', 1)] }, 'junk')['/a']).toHaveLength(1);
    expect(mergeAskStores(null, null)).toEqual({});
    expect(mergeAskStores({ '/a': 'x' }, { '/a': [null, { id: 3 }] })).toEqual({});
  });
  it('joins the stored JSON text form too', () => {
    const out = JSON.parse(mergeAskHistory(JSON.stringify({ '/a': [chat('m', 1)] }), JSON.stringify({ '/a': [chat('p', 2)] })));
    expect(out['/a'].map((c: { id: string }) => c.id)).toEqual(['p', 'm']);
    expect(JSON.parse(mergeAskHistory('not json', undefined))).toEqual({});
  });
  it('caps a subject at 20 chats, newest kept', () => {
    const many = Array.from({ length: 25 }, (_, i) => chat(`c${i}`, i));
    const out = mergeAskStores({ '/a': many }, {});
    expect(out['/a']).toHaveLength(20);
    expect(out['/a'][0].id).toBe('c24');
  });
  it('a follow-up asked on each device stays, and a waiting question asked again does not come back', () => {
    const t = (at: number, q: string, more = {}) => ({ at, q, a: 'yes', ...more });
    const c = (at: number, ...turns: object[]) => ({ '/a': [{ id: 'c', at, title: 'c', turns }] });
    const out = mergeAskStores(c(2, t(0, 'start'), t(2, 'Mac')), c(1, t(0, 'start'), t(1, 'Phone')));
    expect(out['/a'][0].turns.map(x => x.q)).toEqual(['start', 'Phone', 'Mac']);
    const again = mergeAskStores(c(1, t(1, 'why', { a: '', pending: true })), c(5, t(5, 'why')));
    expect(again['/a'][0].turns.map(x => x.at)).toEqual([5]);
  });
});
