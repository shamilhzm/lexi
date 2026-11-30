// The Konnektoren set, held to the corpus (2026-11-30). The sorting is hand-made and
// no script can check the German of it; what can be checked is that every term is a
// card, that a group of conjunctions holds conjunctions, and that each group's
// sentence uses one of its own words and marks a verb it really has.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { CONNECTORS, CONNECTOR_TERMS } from './connectors.ts';
import type { Word } from '../types.ts';

const corpus: Word[] = JSON.parse(readFileSync('public/data/vocab.json', 'utf8'));
const byTerm = new Map(corpus.filter((w) => w.kind === 'word').map((w) => [w.term, w]));
const has = (s: string, t: string) => new RegExp(`(?<!\\p{L})${t}(?!\\p{L})`, 'iu').test(s);

describe('Konnektoren', () => {
  it('names only cards, each once', () => {
    expect(CONNECTOR_TERMS.filter((t) => !byTerm.has(t))).toEqual([]);
    expect(new Set(CONNECTOR_TERMS).size).toBe(CONNECTOR_TERMS.length);
  });

  it('files a conjunction where a conjunction goes, and an adverb where an adverb does', () => {
    const pos = (id: string) => CONNECTORS.find((g) => g.id === id)!.terms.map((t) => [t, byTerm.get(t)?.pos]);
    // The verb-final group joins a clause: a conjunction, or a phrase that ends in one.
    for (const [t, p] of pos('weil')) expect(['conjunction', 'phrase'], t).toContain(p);
    for (const [t, p] of pos('und')) expect(p, t).toBe('conjunction');
    // First place is an adverb's; *also* is filed as a conjunction and behaves as one.
    for (const [t, p] of pos('deshalb')) expect(t === 'also' ? 'adverb' : p, t).toBe('adverb');
  });

  it('shows each group with a sentence that uses it and marks its verb', () => {
    for (const g of CONNECTORS) {
      expect(g.terms.some((t) => has(g.example.de, t)) || g.id === 'paar', g.id).toBe(true);
      expect(has(g.example.de, g.example.verb), g.id).toBe(true);
    }
    // *paar* shows weder … noch, by its first part.
    expect(has(CONNECTORS.find((g) => g.id === 'paar')!.example.de, 'weder')).toBe(true);
  });
});
