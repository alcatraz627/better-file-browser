// A note's times, between the ISO text its header holds and the person's own clock.
const pad = (n: number) => String(n).padStart(2, '0');
/** An ISO time as the value a datetime-local box wants. */
export const localValue = (iso: string): string => { const d = new Date(iso); return isFinite(+d) ? `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}` : ''; };
/** A datetime-local value as the header writes it, or null when it is no time. */
export const isoOf = (local: string): string | null => { const d = new Date(local); return isFinite(+d) ? d.toISOString().replace(/\.\d{3}Z$/, 'Z') : null; };
/** A time as a short phrase: "Nov 2, 9:00 AM". */
export const whenShort = (iso: string): string => new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
