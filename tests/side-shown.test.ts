import { describe, it, expect, vi, beforeEach } from 'vitest';
import { initSidebarShown, sidebarShown, askSidebar, chooseSidebar, windowFolds } from '../src/side-shown';

vi.mock('../src/motion', () => ({ slideSidebar: vi.fn() }));

let narrow = false, turned = () => {};
const resize = (to: boolean) => { narrow = to; turned(); };
beforeEach(() => {
  narrow = false;
  vi.stubGlobal('matchMedia', () => ({ get matches() { return narrow; }, addEventListener: (_: string, f: () => void) => { turned = f; } }));
});

describe('whether the sidebar shows', () => {
  it('a narrow window folds it away and a wide one gives it back', () => {
    initSidebarShown(true);
    resize(true);
    expect([sidebarShown(), windowFolds()]).toEqual([false, true]);
    chooseSidebar(true, true);
    expect(sidebarShown()).toBe(true);
    resize(false); resize(true);
    expect(sidebarShown()).toBe(false);   // opened by hand was for the window as it was
  });
  it('stays away while editing, whatever the preview and the window do', () => {
    initSidebarShown(true);
    askSidebar('dock', false);
    askSidebar('editor', false);
    askSidebar('dock', null);
    resize(true); resize(false);
    expect(sidebarShown()).toBe(false);
    askSidebar('editor', null);
    expect(sidebarShown()).toBe(true);
  });
  it('closing a docked preview in a narrow window leaves it folded', () => {
    initSidebarShown(true);
    askSidebar('dock', false);
    resize(true);
    askSidebar('dock', null);
    expect(sidebarShown()).toBe(false);
  });
  it('a press beats what was asked before it, and a repeated ask does not take it back', () => {
    initSidebarShown(true);
    askSidebar('dock', false);
    chooseSidebar(true);
    askSidebar('dock', false);   // the next file in the same docked preview
    expect(sidebarShown()).toBe(true);
  });
  it('Settings in the sidebar brings it out and puts it back', () => {
    initSidebarShown(false);
    askSidebar('pane', true);
    expect(sidebarShown()).toBe(true);
    askSidebar('pane', null);
    expect(sidebarShown()).toBe(false);
  });
});
