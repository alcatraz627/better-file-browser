// The ears of this Mac: a recording into words, and words into the fields of a
// form. Both are lm's (`lm hear`), so bfb has no speech or reading of its own.
// In the extension they are reached through the notes host; a decision page
// served over http reaches them through gcc's page server (dp-web.ts).
import { notes } from './notes';

/** One thing that can be filled in by voice, in the shape `lm hear form` reads. */
export interface SayField { id: string; label: string; type: SayKind; value: SayValue; group?: string; hint?: string; options?: { value: string; label: string }[] }
export type SayKind = 'text' | 'longtext' | 'email' | 'url' | 'tel' | 'number' | 'date' | 'month' | 'time' | 'datetime' | 'yesno' | 'choice' | 'many';
export type SayValue = string | boolean | string[];
/** The most fields it takes at once. */
export const MOST_FIELDS = 60;
/** What goes in which field, and the words that found none. */
export interface SayFills { fills: { id: string; value: unknown }[]; left: string }

export interface Ears {
  /** What was said, empty when nobody spoke. */
  hear(base64: string, mime: string): Promise<string>;
  /** Load the models while the person is still talking; for a form, the one that reads the words too. */
  warm(form?: boolean): Promise<unknown>;
  fill(fields: SayField[], text: string): Promise<SayFills>;
}
export const macEars: Ears = { hear: notes.hear, warm: notes.hearWarm, fill: notes.hearForm };
