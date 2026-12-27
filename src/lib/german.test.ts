import { describe, it, expect } from 'vitest';
import { isGerman, langOf } from './german.ts';

describe('isGerman', () => {
  it('reads a German sentence as German', () => {
    expect(isGerman('Der Text sagt, dass die Bibliothek am Montag nicht geöffnet ist.')).toBe(true);
    expect(langOf('Sie hat das nicht gesagt.')).toEqual({ lang: 'de', translate: 'no' });
  });
  it('leaves an English note alone, even one that quotes German', () => {
    expect(isGerman('The verb goes to the end after „weil“, so this order is wrong.')).toBe(false);
    expect(langOf('It is in the first line of the text.')).toEqual({});
  });
});
