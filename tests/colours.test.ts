import { describe, it, expect } from 'vitest';
import { COLORS, COLOR_HEX, nameOf, paintOf, swatchesHtml } from '../src/colours';
import { cycleTagColor, TAG_COLORS } from '../src/places';


describe('one set of colours', () => {
  it('reads a colour saved before the eight as the nearest of them, and any other as none', () => {
    expect(nameOf('#4a9eff')).toBe('blue');
    expect(nameOf('#D97757')).toBe('orange');
    expect(nameOf(COLOR_HEX.teal)).toBe('teal');
    expect(nameOf('purple')).toBe('purple');
    expect(nameOf('#123456')).toBeNull();
    expect(nameOf('')).toBeNull();
  });
  it('draws a name in the theme, and a hex as it is', () => {
    expect(paintOf('red')).toBe('var(--nc-red)');
  });
  it('offers the same eight in every picker, marking the saved one even when it was saved as an older hex', () => {
    const html = swatchesHtml('#58a6ff', 'hex');
    expect(html.match(/fe-rp-c/g)?.length).toBe(COLORS.length);
    expect(html).toContain(`class="fe-rp-c on" data-c="${COLOR_HEX.blue}"`);
    expect(swatchesHtml('green')).toContain('class="fe-rp-c on" data-c="green"');
  });
  it('moves an older tag colour on to the next of the eight', () => {
    expect(TAG_COLORS.every(c => nameOf(c))).toBe(true);
    expect(cycleTagColor([{ name: 'a', color: '#58a6ff' }], 'a')[0].color).toBe(COLOR_HEX.green);
  });
});
