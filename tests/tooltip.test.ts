import { describe, it, expect } from 'vitest';
import { tipParts } from '../src/tooltip';

describe('tooltip text', () => {
  it('moves a key written into the text to the keys row', () => {
    expect(tipParts('Settings (press ,) · theme and views', [','])).toEqual({ title: 'Settings', sub: 'theme and views', keys: [','] });
  });
  it('splits on a new line, then on a middle dot', () => {
    expect(tipParts('/a/b\n1 jumps · click switches')).toEqual({ title: '/a/b', sub: '1 jumps · click switches', keys: [] });
    expect(tipParts('Close (w) · drag to reorder', ['w'])).toEqual({ title: 'Close', sub: 'drag to reorder', keys: ['w'] });
  });
  it('takes a key written at the end as the key when none is given', () => {
    expect(tipParts('Reply (⌘↵)')).toEqual({ title: 'Reply', sub: '', keys: ['⌘↩'] });
    expect(tipParts('Next match (Enter)').keys).toEqual(['↩']);
    expect(tipParts('Cancel (Esc)')).toEqual({ title: 'Cancel', sub: '', keys: ['Esc'] });
    expect(tipParts('Words in brackets (like these)')).toEqual({ title: 'Words in brackets (like these)', sub: '', keys: [] });
  });
  it('splits a short name from what it covers, and never at a comma', () => {
    expect(tipParts('Talk: note, question or search')).toMatchObject({ title: 'Talk', sub: 'note, question or search' });
    expect(tipParts('Copy, save or delete')).toMatchObject({ title: 'Copy, save or delete', sub: '' });
  });
  it('keeps a plain sentence whole', () => {
    expect(tipParts('Copy full file contents to clipboard').title).toBe('Copy full file contents to clipboard');
    expect(tipParts('Reads text files in this folder, or every subfolder').sub).toBe('');
  });
});
