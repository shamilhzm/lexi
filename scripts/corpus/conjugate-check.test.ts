// Holds `corpus:conjugate-check` at zero: a verb the conjugator calls reliable
// must produce a present, a Präteritum and a Partizip II its own attested table
// contains. 33 pasts did not on 2026-11-21 (*lügte, wehtute, vorgeaussetzt, beschuf*).
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  conjugateDisagreements, unexcused, RULED, TWO_PASTS,
  NOT_PRINTED, TWO_PRESENTS, CONJUGATOR_WRONG,
} from './conjugate-check.ts';
import { conjugate } from '../../src/lib/conjugate.ts';
import type { Word } from '../../src/types.ts';

const words: Word[] = JSON.parse(readFileSync('public/data/vocab.json', 'utf8'));
const attested: Record<string, string[]> = JSON.parse(readFileSync('public/data/inflections.json', 'utf8'));

describe('the conjugator agrees with the attested tables', () => {
  const { checked, wrong, twoPasts, twoPresents } = conjugateDisagreements(words, attested);
  it('checks enough verbs to mean something', () => {
    expect(checked).toBeGreaterThan(1500);
  });
  it('generates no reliable form the table lacks, outside the ruled list', () => {
    expect(wrong.filter((d) => unexcused(d).length).map((d) => `${d.verb}: ${unexcused(d).join(', ')}`)).toEqual([]);
  });
  it('keeps no ruling that no longer fires', () => {
    expect(Object.keys(RULED).filter((v) => !wrong.some((d) => d.verb === v))).toEqual([]);
  });
  it('keeps no excused form the table now prints or the conjugator no longer gives', () => {
    const stale = Object.entries(NOT_PRINTED).flatMap(([v, forms]) =>
      forms.filter((f) => !wrong.some((d) => d.verb === v && d.generated.includes(f))));
    expect(stale).toEqual([]);
  });
  it('rules every verb whose table holds two presents, or lists it as wrong', () => {
    const open = twoPresents.filter((d) => !TWO_PRESENTS[d.verb] && !CONJUGATOR_WRONG[d.verb]);
    expect(open.map((d) => `${d.verb}: ${d.generated} / ${d.also}`)).toEqual([]);
  });
  it('keeps no two-presents ruling, and no listed fault, that no longer fires', () => {
    const rows = [...Object.keys(TWO_PRESENTS), ...Object.keys(CONJUGATOR_WRONG)];
    expect(rows.filter((v) => !twoPresents.some((d) => d.verb === v))).toEqual([]);
  });
  // *schaffen* gave *schuf* on a card that means *manage*, and its table, which
  // holds both, attested it (2026-11-21).
  it('rules every verb whose table holds two pasts', () => {
    expect(twoPasts.filter((d) => !TWO_PASTS[d.verb]).map((d) => `${d.verb}: ${d.generated} / ${d.also}`)).toEqual([]);
  });
  it('keeps no two-pasts ruling that no longer fires', () => {
    expect(Object.keys(TWO_PASTS).filter((v) => !twoPasts.some((d) => d.verb === v))).toEqual([]);
  });
});

describe('a wrong present is caught', () => {
  const only = words.filter((w) => w.pos === 'verb' && ['fahren', 'einladen', 'gehen'].includes(w.term));
  const breaking = (verb: string, person: number, form: string): typeof conjugate => (inf) => {
    const c = conjugate(inf);
    if (inf !== verb) return c;
    const praesens = [...c.praesens] as typeof c.praesens;
    praesens[person] = form;
    return { ...c, praesens };
  };
  it.each([
    ['ich', 0, 'gehee', 'gehen', 'gehee'],
    ['du, unchanged stem', 1, 'fahrst', 'fahren', 'fahrst'],
    ['er', 2, 'fährtet', 'fahren', 'fährtet'],
    ['ihr', 4, 'fährtt', 'fahren', 'fährtt'],
    ['du of a separable verb', 1, 'ladst ein', 'einladen', 'einladst'],
  ] as const)('%s', (_name, person, form, verb, joinedForm) => {
    const { wrong } = conjugateDisagreements(only, attested, breaking(verb, person, form));
    expect(wrong.map((d) => [d.verb, d.generated])).toEqual([[verb, [joinedForm]]]);
  });
  // The limit the header names: the table gives a form no person.
  it('cannot see an er spelled like the ihr form', () => {
    expect(conjugateDisagreements(only, attested, breaking('fahren', 2, 'fahrt')).wrong).toEqual([]);
  });
});
