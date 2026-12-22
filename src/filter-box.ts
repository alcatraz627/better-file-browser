// The listing's filter box. The best match is selected as you type, so Enter
// opens it; the arrows move the selection and the cursor stays in the box; Esc
// clears the words first and leaves the box second. Every search in bfb, and in
// the owner's other apps, answers these keys the same way (docs/system/keys.md).

/** The match to select: the exact name, then one that starts with the words, then the first. -1 when nothing matches. */
export function bestMatch(names: (string | null)[], words: string): number {
  const w = words.trim().toLowerCase(), low = names.map(n => n?.toLowerCase() ?? null);
  const at = [low.findIndex(n => n === w || n?.replace(/\.[^.]+$/, '') === w), low.findIndex(n => !!n?.startsWith(w)), low.findIndex(n => n !== null)];
  return at.find(i => i >= 0) ?? -1;
}

export interface FilterBox {
  /** The listing's rows as shown, with null for one that is never a match, such as the parent folder. */
  names(): (string | null)[];
  /** The selected row, or -1. */
  at(): number;
  select(i: number): void;
  open(i: number): void;
  /** Filter by these words. */
  ask(words: string): void;
  /** Settles once the filter has been applied. */
  ready(): Promise<void>;
}

export function wireFilterBox(input: HTMLInputElement, o: FilterBox): void {
  let moved = false;
  const pick = () => { if (moved || !input.value.trim()) return; const i = bestMatch(o.names(), input.value); if (i >= 0) o.select(i); };
  const ask = () => { moved = false; o.ask(input.value); void o.ready().then(pick); };
  input.addEventListener('input', ask);
  input.addEventListener('keydown', e => {
    if (e.isComposing) return;
    if (e.key === 'Escape') {
      e.stopPropagation(); e.preventDefault();
      if (input.value) { input.value = ''; ask(); } else input.blur();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); e.stopPropagation();
      const step = e.key === 'ArrowDown' ? 1 : -1, names = o.names();
      let i = o.at() < 0 && step < 0 ? names.length : o.at();
      do i += step; while (i >= 0 && i < names.length && names[i] === null);
      if (i >= 0 && i < names.length) { moved = true; o.select(i); }
    } else if (e.key === 'Enter') {
      e.preventDefault(); e.stopPropagation();
      void o.ready().then(() => { pick(); const i = o.at(); if (i >= 0 && o.names()[i] !== null) o.open(i); });
    }
  });
}
