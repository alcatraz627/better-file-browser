// The kept preview windows: one per file, raised by a press, dragged by the title bar, and closed
// by the title bar's button or by Esc in the one the keyboard is in.
import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('../src/file-fetch', () => ({ fetchFileText: async () => 'plain words', fileExists: async () => true, FileFetchError: class extends Error {} }));
import { openPeek, peekKeys, peekHolds, initPeek } from '../src/peek-window';

const press = (el: EventTarget, type: string, x = 0, y = 0) => el.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y, button: 0 }));
const esc = () => new KeyboardEvent('keydown', { key: 'Escape', cancelable: true, bubbles: true });
const all = () => [...document.querySelectorAll<HTMLElement>('.fe-peek')];
const stack = (el: HTMLElement) => Number(el.style.getPropertyValue('--peek-n'));

describe('kept preview windows', () => {
  const tab = vi.fn();
  beforeEach(() => { document.body.innerHTML = '<div id="fe"></div>'; tab.mockClear(); initPeek({ notify: () => {}, openTab: tab }); });

  it('opens one window for a file, and a second open brings it up instead of adding another', () => {
    const a = openPeek('/n/a.txt'), b = openPeek('/n/b.txt');
    expect(all()).toHaveLength(2);
    expect(stack(b)).toBeGreaterThan(stack(a));
    expect(openPeek('/n/a.txt')).toBe(a);
    expect(all()).toHaveLength(2);
    expect(stack(a)).toBeGreaterThan(stack(b));
  });

  it('is brought to the front by a press anywhere on it, and is not closed by a press elsewhere', () => {
    const a = openPeek('/n/a.txt'), b = openPeek('/n/b.txt');
    press(document.body, 'pointerdown');
    expect(all()).toHaveLength(2);
    press(a.querySelector('.fe-peek-body')!, 'pointerdown');
    expect(stack(a)).toBeGreaterThan(stack(b));
  });

  it('moves with its title bar, but not when a button in it is pressed', async () => {
    const a = openPeek('/n/a.txt', { x: 200, y: 100 });
    const start = a.style.left;
    press(a.querySelector('[data-act="tab"]')!, 'pointerdown', 10, 10);
    press(document, 'pointermove', 90, 10);
    press(document, 'pointerup');
    expect(a.style.left).toBe(start);
    press(a.querySelector('.fe-peek-head')!, 'pointerdown', 10, 10);
    press(document, 'pointermove', 110, 60);
    press(document, 'pointerup');
    expect(a.style.left).not.toBe(start);
    expect(parseInt(a.style.top)).toBeGreaterThan(0);
    // The click that ends a drag is dropped, so it never presses what the pointer was let go over.
    await new Promise(r => setTimeout(r));
  });

  it('closes with its button, stops listening to the page, and opens its file as a tab with the other', () => {
    const on = vi.spyOn(window, 'addEventListener');
    const a = openPeek('/n/a.txt');
    const ends = on.mock.calls.filter(c => c[0] === 'message' || c[0] === 'blur').map(c => (c[2] as AddEventListenerOptions).signal!);
    on.mockRestore();
    a.querySelector<HTMLElement>('[data-act="tab"]')!.click();
    expect(tab).toHaveBeenCalledWith('/n/a.txt');
    a.querySelector<HTMLElement>('[data-act="close"]')!.click();
    expect(all()).toHaveLength(0);
    expect(ends.length === 2 && ends.every(s => s.aborted)).toBe(true);
  });

  it('closes on Esc only the window the keyboard is in, and leaves Esc alone elsewhere', () => {
    const a = openPeek('/n/a.txt'), b = openPeek('/n/b.txt');
    a.focus();
    expect(peekHolds(document.activeElement)).toBe(true);
    const e = esc();
    expect(peekKeys(e)).toBe(true);
    expect(e.defaultPrevented).toBe(true);
    expect(all()).toEqual([b]);
    (document.activeElement as HTMLElement | null)?.blur();
    document.body.focus();
    expect(peekKeys(esc())).toBe(false);
    expect(all()).toEqual([b]);
  });
});
