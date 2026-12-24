import { afterEach, describe, expect, it, vi } from 'vitest';
import { changedRows, fillForm, readForm, unfillForm } from '../src/form-fields';

const page = (html: string) => { document.body.innerHTML = html; return readForm(); };
const brief = (html: string) => page(html).map(h => [h.field.label, h.field.type, h.field.value]);
const idOf = (form: ReturnType<typeof readForm>, label: string) => form.find(h => h.field.label === label)!.field.id;
afterEach(() => { document.body.innerHTML = ''; });

const ORDER = `<form id="order"><label for="n">Name *</label><input id="n" name="name">
  <label>Town <select name="town"><option value="">Pick one</option><option value="pn">Pune</option><option value="gx">Goa</option></select></label>
  <fieldset><legend>Size</legend><label><input type="radio" name="size" value="s">Small</label><label><input type="radio" name="size" value="l">Large</label></fieldset>
  <fieldset><legend>Extras</legend><label><input type="checkbox" name="x">Milk</label><label><input type="checkbox" name="x">Sugar</label></fieldset>
  <label><input type="checkbox" name="gift">A gift</label><label>Notes<textarea name="notes">Ring twice.</textarea></label><button>Send</button></form>`;

describe('reading a form', () => {
  it('gives each question once, with its label, kind and what it holds', () => {
    expect(brief(ORDER)).toEqual([['Name', 'text', ''], ['Town', 'choice', ''], ['Size', 'choice', ''], ['Extras', 'many', []], ['A gift', 'yesno', false], ['Notes', 'longtext', 'Ring twice.']]);
    expect(readForm().map(h => h.field.options?.map(o => o.label))).toEqual([undefined, ['Pune', 'Goa'], ['Small', 'Large'], ['Milk', 'Sugar'], undefined, undefined]);
  });
  it('finds a label wherever the page put it', () => {
    expect(brief(`<table><tr><td>First name:</td><td><input name="a"></td></tr></table>Age <input name="b" type="number">
      <span id="q">Your email</span><div><input aria-labelledby="q" type="email"></div><input placeholder="Company"><input name="billing[postCode]">`).map(x => x[0]))
      .toEqual(['First name', 'Age', 'Your email', 'Company', 'billing post Code']);
  });
  it('reads the dots and ticks that pages draw themselves', () => {
    expect(brief(`<div role="radiogroup" aria-label="How was it"><div role="radio" aria-checked="true">Good</div><div role="radio" aria-checked="false">Bad</div></div><div role="checkbox" aria-checked="false" aria-label="Call me"></div>`))
      .toEqual([['How was it', 'choice', '0'], ['Call me', 'yesno', false]]);
  });
  it('never reads a secret, or a field nobody can fill', () => {
    expect(brief(`<label>Password<input type="password"></label><label>Card number<input></label><label>CVV<input></label><input autocomplete="cc-exp" placeholder="Expiry"><label>Code<input autocomplete="one-time-code"></label>
      <label>PIN<input></label><input type="hidden" name="token"><label>File<input type="file"></label><label>Old<input readonly></label><label>Off<input disabled></label><div aria-hidden="true"><label>Trap<input></label></div><label>PIN code<input name="pin_code"></label>
      <label>Bank PIN code<input></label><label>PIN code of the card<input></label><label>PIN code<input name="atm_pin"></label><fieldset><legend>Debit card</legend><label>PIN code<input></label></fieldset>`))
      .toEqual([['PIN code', 'text', '']]);
  });
  it('takes the form in use when it asks for more than one thing, and leaves out a site search', () => {
    document.body.innerHTML = `<form role="search"><input type="search" aria-label="Search"></form><form id="a"><input aria-label="One"><input aria-label="Two"></form><form><input aria-label="Three"></form>`;
    const near = (sel: string) => readForm(document, document.querySelector(sel)).map(h => h.field.label);
    expect([near('#a input'), near('[type=search]'), readForm().length]).toEqual([['One', 'Two'], ['One', 'Two', 'Three'], 3]);
  });
});

describe('filling it in', () => {
  const said = (form: ReturnType<typeof readForm>) => [['Name', 'Asha'], ['Town', 'gx'], ['Size', '1'], ['Extras', ['1']], ['A gift', true], ['Notes', 'Leave it at the door']].map(([l, value]) => ({ id: idOf(form, l as string), value }));
  const state = () => { const f = document.forms[0], v = new FormData(f); return [v.get('name'), v.get('town'), v.get('size'), [...f.querySelectorAll<HTMLInputElement>('[name=x]')].map(x => x.checked), v.has('gift'), v.get('notes')]; };

  it('puts every kind of value in, tells the page, and Undo puts all of it back', async () => {
    const form = page(ORDER), before = state(), told: string[] = [];
    document.addEventListener('change', e => told.push((e.target as HTMLInputElement).name));
    const done = await fillForm(form, said(form));
    expect(state()).toEqual(['Asha', 'gx', 'l', [false, true], true, 'Ring twice.\nLeave it at the door']);
    expect(told).toEqual(['name', 'town', 'size', 'x', 'gift', 'notes']);
    expect(changedRows(form, done).map(r => [r.item, r.was, r.now])).toEqual([['Name', '', 'Asha'], ['Town', '', 'Goa'], ['Size', '', 'Large'], ['Extras', '', 'Sugar'], ['A gift', 'Off', 'On'], ['Notes', '', 'Leave it at the door']]);
    expect(await unfillForm(form, done)).toEqual([]);
    expect(state()).toEqual(before);
  });
  it('drops a value the form does not offer or the page takes back, and Undo leaves later edits alone', async () => {
    const form = page(ORDER), name = document.querySelector<HTMLInputElement>('#n')!, notes = document.querySelector('textarea')!;
    notes.addEventListener('input', () => { notes.value = 'Ring twice.'; });
    const done = await fillForm(form, [...said(form).filter(f => f.id !== idOf(form, 'Town')), { id: idOf(form, 'Town'), value: 'Paris' }, { id: 'f99', value: 'x' }]);
    expect(done.map(d => form.find(h => h.field.id === d.id)!.field.label)).not.toEqual(expect.arrayContaining(['Town']));
    expect(done.some(d => d.id === idOf(form, 'Notes'))).toBe(false);
    name.value = 'Asha Rao';
    expect((await unfillForm(form, done)).map(d => d.id)).toEqual([idOf(form, 'Name')]);
    expect([name.value, state()[4]]).toEqual(['Asha Rao', false]);
  });
  it('tells two fields with one label apart by their group', async () => {
    const form = page('<fieldset><legend>Bill to</legend><label>City<input></label></fieldset><fieldset><legend>Send to</legend><label>City<input></label></fieldset>');
    expect(changedRows(form, await fillForm(form, [{ id: 'f0', value: 'Pune' }, { id: 'f1', value: 'Goa' }])).map(r => `${r.item} ${r.now}`)).toEqual(['Bill to: City Pune', 'Send to: City Goa']);
  });
  it('holds back a page that submits when a field changes, at once or a moment later', async () => {
    vi.useFakeTimers();
    try {
      const form = page(ORDER), f = document.forms[0];
      let sent = 0;
      f.addEventListener('submit', e => { e.preventDefault(); sent++; });
      f.addEventListener('change', () => { f.requestSubmit(); setTimeout(() => f.requestSubmit(), 400); });
      const filled = fillForm(form, said(form));
      await vi.advanceTimersByTimeAsync(1000);
      expect((await filled).length).toBe(6);
      expect(sent).toBe(0);
      await vi.advanceTimersByTimeAsync(1000);
      f.requestSubmit();
      expect(sent).toBe(1);
    } finally { vi.useRealTimers(); }
  });
  it('follows a field the page drew again, and says so when it has gone', async () => {
    const form = page('<div><label>City<input value="Delhi"></label></div>'), at = document.querySelector('div')!;
    at.addEventListener('input', () => { const v = at.querySelector('input')!.value; at.innerHTML = '<label>City<input></label>'; at.querySelector('input')!.value = v; });
    const done = await fillForm(form, [{ id: 'f0', value: 'Kyoto' }]);
    expect([done, at.querySelector('input')!.value]).toEqual([[{ id: 'f0', was: 'Delhi', now: 'Kyoto' }], 'Kyoto']);
    expect([await unfillForm(form, done), at.querySelector('input')!.value]).toEqual([[], 'Delhi']);
    at.remove();
    expect(await unfillForm(form, done)).toEqual(done);
  });
});
