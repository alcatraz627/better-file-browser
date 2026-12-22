import { describe, it, expect, afterEach } from 'vitest';
import { KEYMAP, capsFor } from '../src/keymap';
import { keyToken, listenForKeys, score, setContext, iconFor } from '../src/commands';
import { countUse, clickedOften } from '../src/key-use';
import { setKeys, restoreKeys, currentKeys, ranAs, refuse, clashes, asWritten, shownKey, keyCap, freeKeyFor, giveKey } from '../src/key-overrides';

const ev = (key: string, mods: Partial<Record<'metaKey' | 'shiftKey' | 'altKey' | 'ctrlKey', boolean>> = {}, code = '') =>
  ({ key, code, metaKey: false, shiftKey: false, altKey: false, ctrlKey: false, ...mods }) as KeyboardEvent;

describe('keymap', () => {
  it('has unique ids', () => {
    const ids = KEYMAP.map(d => d.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('never gives one key two commands in the same place', () => {
    const seen = new Map<string, string>();
    for (const d of KEYMAP.filter(x => x.own)) for (const k of d.keys) {
      const slot = `${d.scope ?? 'any'}|${k}`;
      expect(seen.get(slot), `${k} in ${d.scope ?? 'any'}: ${seen.get(slot)} and ${d.id}`).toBeUndefined();
      seen.set(slot, d.id);
    }
  });
  it('no own single key starts a sequence too', () => {
    // A decision page has no "g …" sequences, and dispatch runs a scoped
    // single key before it waits for a second, so its "g" (first card) is fine.
    // A dialog is the same: nothing behind it answers while it is open.
    const singles = new Set(KEYMAP.filter(d => d.own && d.scope !== 'decision' && d.scope !== 'dialog').flatMap(d => d.keys).filter(k => !k.includes(' ')));
    const starts = new Set(KEYMAP.filter(d => d.own).flatMap(d => d.keys).filter(k => k.includes(' ') && !k.startsWith('hold ')).map(k => k.split(' ')[0]));
    for (const s of starts) expect(singles.has(s), s).toBe(false);
  });
  it('a row that names a button names a real selector, and the file page buttons\' keys clash with nothing', () => {
    for (const d of KEYMAP.filter(x => x.button)) expect(() => document.querySelectorAll(d.button!), d.id).not.toThrow();
    for (const id of ['fp-icon', 'fp-wrap', 'fp-keep', 'fp-export', 'fp-heads']) expect(clashes(id, currentKeys(id)[0]), id).toEqual([]);
  });
  it('every row\'s Settings link is a real selector and every icon it names exists', () => {
    for (const d of KEYMAP.filter(x => x.setting)) expect(() => document.querySelectorAll(d.setting!), d.id).not.toThrow();
    for (const d of KEYMAP.filter(x => x.icon)) expect(iconFor({ ...d, group: 'none' }), `${d.id}: ${d.icon}`).toMatch(/^<svg/);
  });
  it('a key clicked more than pressed is offered, and one pressed more is not', () => {
    localStorage.clear();
    for (let i = 0; i < 6; i++) countUse('fp-wrap', 'click');
    for (let i = 0; i < 6; i++) countUse('fp-raw', 'click');
    for (let i = 0; i < 9; i++) countUse('fp-raw', 'key');
    countUse('fp-copy', 'click');
    expect(clickedOften().map(u => [u.id, u.clicks])).toEqual([['fp-wrap', 6]]);
  });
  it('offers a control with no key a key nothing else uses, and gives it one', () => {
    const key = freeKeyFor('Zap it', '');
    expect(key).not.toBe('');
    expect(KEYMAP.some(d => currentKeys(d.id).some(k => k.split(' ')[0] === key))).toBe(false);
    giveKey({ id: 'sel:#zap', sel: '#zap', title: 'Zap it' }, key);
    expect(KEYMAP.find(d => d.id === 'sel:#zap')).toMatchObject({ button: '#zap', keys: [key] });
    expect(freeKeyFor('Zap it', 'other')).not.toBe(key);
    restoreKeys({});
  });
});

describe('capsFor', () => {
  it('splits modifiers and keys', () => {
    expect(capsFor('⌘K')).toEqual(['meta', 'k']);
    expect(capsFor('⇧T')).toEqual(['shift', 't']);
    expect(capsFor('?')).toEqual(['shift', '/']);
    expect(capsFor('g h')).toEqual(['g', 'h']);
    expect(capsFor('⇧F6')).toEqual(['shift', 'f6']);
    expect(capsFor('⌥↩')).toEqual(['alt', 'enter']);
    expect(capsFor('hold ⌥')).toEqual(['alt']);
    expect(capsFor('Home')).toEqual(['fn', 'left']);
  });
});

describe('keyToken', () => {
  it('writes keys the way the key map does', () => {
    expect(keyToken(ev('k', { metaKey: true }))).toBe('⌘K');
    expect(keyToken(ev('T', { shiftKey: true }))).toBe('⇧T');
    expect(keyToken(ev('?', { shiftKey: true }))).toBe('?');
    expect(keyToken(ev('{', { shiftKey: true }))).toBe('⇧[');
    expect(keyToken(ev('ArrowDown', { shiftKey: true }))).toBe('⇧↓');
    expect(keyToken(ev('Enter', { altKey: true }))).toBe('⌥↩');
    expect(keyToken(ev('F6', { shiftKey: true }))).toBe('⇧F6');
    expect(keyToken(ev('˙', { altKey: true }, 'KeyH'))).toBe('⌥H');
    expect(keyToken(ev('.'))).toBe('.');
  });
  it('every own key is something keyToken can produce', () => {
    const producible = (k: string) => k.startsWith('hold ') || k.split(' ').every(p => /^([⌘⌃⌥⇧]*)(.+)$/.test(p));
    for (const d of KEYMAP.filter(x => x.own)) for (const k of d.keys) expect(producible(k), k).toBe(true);
  });
});

describe('palette score', () => {
  it('prefers a word start, then a substring, then a loose match', () => {
    expect(score('List', 'list')).toBeGreaterThan(score('Hidden files list', 'list'));
    expect(score('Sort by name', 'sbn')).toBeGreaterThan(0);
    expect(score('Tree', 'xyz')).toBe(0);
    expect(score('Copy selected paths', 'sett')).toBe(0);
    expect(score('Settings', 'sett')).toBeGreaterThan(score('Copy selected paths', 'sele'));
  });
});

describe('the owner\'s own keys', () => {
  afterEach(() => restoreKeys({}));
  const def = (id: string) => KEYMAP.find(d => d.id === id)!;

  it('tells a command the key it shipped with, so its code needs no change', () => {
    setKeys({ 'tab-step': ['9', ']'] });
    expect(ranAs(def('tab-step'), '9')).toBe('[');
    expect(ranAs(def('tab-step'), '[')).toBe('');
    setKeys({ 'tab-jump': ['z 1…9'] });
    expect(ranAs(def('tab-jump'), 'z 4')).toBe('e 4');
    expect(ranAs(def('tab-jump'), 'e 4')).toBe('');
  });
  it('lists only the keys in force, and drops a choice that equals the default', () => {
    setKeys({ move: ['↑', '↓', '', 'j'] });
    expect(def('move').keys).toEqual(['↑', '↓', 'j']);
    expect(ranAs(def('move'), 'j')).toBe('j');
    setKeys({ move: ['↑', '↓', 'k', 'j'] });
    expect(localStorage.getItem('bfb-keys-v1')).toBe('{}');
  });
  it('finds who has a key, and lets a place keep its own', () => {
    expect(clashes('terminal', 'b').map(c => [c.id, c.both])).toEqual([['save', false]]);
    expect(clashes('copy-path', 'b').map(c => [c.id, c.both])).toEqual([['save', true]]);
    expect(clashes('terminal', 'g').some(c => c.id === 'home')).toBe(true);   // g starts pairs
    expect(clashes('terminal', 'e 4').map(c => c.id)).toEqual(['tab-jump']);
    expect(clashes('sidebar', 'u')).toEqual([]);   // nothing uses u
    expect(clashes('ed-bold', '⌘K').map(c => c.id)).toEqual(['ed-link']);
  });
  it('refuses keys that cannot work', () => {
    expect(refuse('sidebar', '⌘T')).not.toBe('');
    expect(refuse('sidebar', 'Esc')).not.toBe('');
    expect(refuse('ed-save', 'q')).not.toBe('');
    expect(refuse('ed-save', '⌃S')).toBe('');
    expect(refuse('ed-bold', '⌘Z')).toMatch(/cannot move/);   // Undo keeps its key, so nothing else may take it
    expect(refuse('ed-bold', '⌘K')).toBe('');
  });
  it('writes a number row as nine keys, and renames keys shown in tooltips', () => {
    expect(asWritten('tab-jump', 0, 'z')).toBe('z 1…9');
    setKeys({ 'ed-bold': ['⌘⇧B', '⌘I', '⌘E'] });
    expect(shownKey('⌘B', ['editor'])).toBe('⌘⇧B');
    expect(shownKey('⌘I', ['editor'])).toBe('⌘I');
    setKeys({ 'ed-done': ['⌘⌥D'] });
    expect([shownKey('⌘↩', ['editor']), shownKey('⌘↵', ['comment'])]).toEqual(['⌘⌥D', '⌘↵']);
  });
  it('draws a menu key from the row, so a moved key moves in the menu too', () => {
    expect(keyCap('tab-pin', 'k', 'span')).toBe('<span data-key-of="tab-pin" class="k">p</span>');
    expect(keyCap('tree-levels', '', 'span', 3)).toContain('>v 3<');
    setKeys({ 'tree-levels': ['z 1…9'] });
    expect(keyCap('tree-levels', '', 'span', 3)).toContain('>z 3<');
  });
  it('a damaged store reads as no changes', () => {
    localStorage.setItem('bfb-keys-v1', '{"sidebar":"m"}');
    restoreKeys(JSON.parse('{}'));
    expect(currentKeys('sidebar')).toEqual(['\\']);
  });
});

describe('keys two surfaces share', () => {
  afterEach(() => { restoreKeys({}); document.body.innerHTML = ''; });
  it('a moved Post leaves Save and close alone in the editor, and a moved Bold never lands in a comment box', () => {
    document.body.innerHTML = '<textarea id="ed"></textarea><textarea id="cm"></textarea>';
    const heard: string[] = [];
    for (const t of document.querySelectorAll('textarea')) t.addEventListener('keydown', e => heard.push(`${t.id} ${keyToken(e)}`));
    setContext(() => ({ scopes: new Set(['any', 'file', document.activeElement!.id === 'cm' ? 'comment' : 'editor']), typing: true, blocked: false }));
    listenForKeys();
    const press = (id: string, key: string, shiftKey = false) => {
      const t = document.getElementById(id)!;
      t.focus();
      t.dispatchEvent(new KeyboardEvent('keydown', { key, code: key.length === 1 ? 'Key' + key.toUpperCase() : key, metaKey: true, shiftKey, bubbles: true, cancelable: true }));
      return heard.splice(0);
    };
    setKeys({ 'fp-cm-post': ['⌘J', '⌘⇧↩'], 'ed-bold': ['⌘G', '⌘I', '⌘E'] });
    expect(press('ed', 'Enter')).toEqual(['ed ⌘↩']);
    expect(press('cm', 'j')).toEqual(['cm ⌘↩']);
    expect(press('cm', 'Enter')).toEqual([]);
    expect(press('ed', 'g')).toEqual(['ed ⌘B']);
    expect(press('cm', 'g')).toEqual(['cm ⌘G']);
    expect(clashes('fp-cm-post', '⌘B')).toEqual([]);
  });
});
