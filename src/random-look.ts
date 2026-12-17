// "Random" in the Look pickers: a different palette, gradient or movement each
// day. The day itself picks it, so every page and tab agrees with nothing to
// remember, and a list is worn all the way through before any of it repeats.

export const RANDOM = 'random';

/** The day by the clock on the wall, counted from 1970. */
export const dayNumber = (now = new Date()): number => Math.floor((now.getTime() - now.getTimezoneOffset() * 60_000) / 86_400_000);

const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : a;

/** Today's one from a list. Each picker gives a `stride` of its own, so they do not all turn over in step. */
export function ofTheDay(list: readonly string[], stride: number, day = dayNumber()): string {
  while (gcd(stride, list.length) !== 1) stride++;
  return list[(day * stride) % list.length];
}
