// The ear trainer's pairs, held to the cards and the recordings (2026-12-26). A pair that
// fails here would ask a question its two clips cannot answer.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { LAUTE } from './lautpaare.ts';
import { ROUND, round } from '../lib/lautpaare.ts';
import { VOICE_LEVELS, type VoiceFile } from '../lib/voice.ts';
import type { Word } from '../types.ts';

const cards = new Map((JSON.parse(readFileSync('public/data/vocab.json', 'utf8')) as Word[]).map((w) => [w.id, w]));
const speaker = new Map(VOICE_LEVELS.flatMap((l) => {
  const f = JSON.parse(readFileSync(`public/data/voice/${l}.json`, 'utf8')) as VoiceFile;
  return Object.entries(f.clips).map(([id, [, who]]) => [id, f.speakers[who]] as const);
}));
const ALL = LAUTE.flatMap((l) => l.pairs.map((p) => ({ l, p, name: p.join(' | ') })));

/** An IPA as single sounds: a length mark, a syllabic mark or a tie belongs to its letter. */
const sounds = (ipa: string) => ipa.replace(/[ˈˌ.ʔ]/gu, '').match(/\P{M}\u0361\P{M}|\P{M}\p{M}*ː?/gu) ?? [];
/** The one place two words differ, or null. */
function apart(a: string, b: string): [string, string] | null {
  const [x, y] = [sounds(a), sounds(b)];
  const at = x.flatMap((s, i) => (s === y[i] ? [] : [i]));
  return x.length === y.length && at.length === 1 ? [x[at[0]], y[at[0]]] : null;
}

describe('Lautpaare', () => {
  it('reads an IPA sound by sound', () => {
    expect(sounds('ˈhaɪ̯t͡sn̩')).toEqual(['h', 'a', 'ɪ̯', 't͡s', 'n̩']);
    expect(apart('ˈmiːtə', 'ˈmɪtə')).toEqual(['iː', 'ɪ']);
    expect(apart('ˈmiːtə', 'ˈmʊtɐ')).toBeNull();
  });

  it.each(ALL)('$name: both recorded, by one speaker', ({ p }) => {
    expect(speaker.get(p[0])).toBeTruthy();
    expect(speaker.get(p[1])).toBe(speaker.get(p[0]));
  });

  it.each(ALL)('$name: one sound apart, and it is the sound of its group', ({ l, p }) => {
    const d = apart(cards.get(p[0])!.ipa!, cards.get(p[1])!.ipa!);
    expect(d).not.toBeNull();
    expect(l.sounds[0]).toContain(d![0]);
    expect(l.sounds[1]).toContain(d![1]);
  });

  it('has enough pairs for a round of every sound, and each pair once', () => {
    for (const l of LAUTE) expect(l.pairs.length * 2, l.id).toBeGreaterThanOrEqual(ROUND);
    expect(new Set(ALL.map((x) => x.name)).size).toBe(ALL.length);
    expect(new Set(LAUTE.map((l) => l.id)).size).toBe(LAUTE.length);
  });
});

describe('a round', () => {
  const seeded = (s: number) => () => { s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff; return s / 0x80000000; };
  const rounds = LAUTE.flatMap((l) => Array.from({ length: 200 }, (_, k) => round(l, seeded(k * 7919 + 1))));

  it('asks eight times, and never the same pair twice in a row', () => {
    for (const r of rounds) {
      expect(r).toHaveLength(ROUND);
      for (let i = 1; i < r.length; i++) expect(r[i].pair).not.toBe(r[i - 1].pair);
    }
  });

  it('gives nothing to somebody who always answers the same side', () => {
    const asked = rounds.flat();
    expect(asked.filter((f) => f.said === 0).length / asked.length).toBeCloseTo(0.5, 1);
    // Nor to somebody who answers a pair that comes back with its other word.
    const back = rounds.flatMap((r) => r.flatMap((f, i) => r.slice(0, i).filter((g) => g.pair === f.pair).map((g) => g.said !== f.said)));
    expect(back.length).toBeGreaterThan(1000);
    expect(back.filter(Boolean).length / back.length).toBeCloseTo(0.5, 1);
  });

  it('writes nothing: neither the round nor its screen reaches the schedule', () => {
    expect(readFileSync('src/lib/lautpaare.ts', 'utf8')).not.toMatch(/from '[^']*(?:store|srs)/);
    const view = readFileSync('src/views/Hinhoeren.tsx', 'utf8');
    expect(view).not.toMatch(/from '[^']*(?:\/store|\/srs|-store)\.ts'/);
    expect(view).not.toMatch(/localStorage/);
  });
});
