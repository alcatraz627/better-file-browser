// Keys that mean the same in every app the owner uses and have no other home
// here: the list of keys, from anywhere, and taking back what a message on
// screen offers to undo.
import { bind } from './commands';

const undoShown = () => [...document.querySelectorAll<HTMLElement>('.show .fe-toast-act')].find(b => b.textContent === 'Undo');

export function bindSharedKeys(showKeys: () => void): void {
  bind('keys', showKeys);
  bind('keys-any', showKeys);
  bind('undo-shown', () => undoShown()?.click(), () => !!undoShown());
}
