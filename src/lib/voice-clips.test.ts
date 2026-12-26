// The recordings that ship (2026-12-22), and where they may be heard.
//
// Two promises are held here. What ships is what the credits say, in both directions: no
// clip without its speaker and licence, no credit without its clip. And the play button
// stays off every surface that asks the learner a question, but the one whose question is
// the sound (VISION, *A drill that starts from the sound*). The player is voice.test.ts.
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { VOICE_LEVELS, type VoiceFile } from './voice.ts';
import { said } from './slug.ts';

const ROOT = join(import.meta.dirname, '..', '..');
const VOICE = join(ROOT, 'public', 'data', 'voice');
const json = <T>(f: string) => JSON.parse(readFileSync(f, 'utf8')) as T;

describe('what ships', () => {
  const cards = new Map(json<{ id: string; term: string; level: string; kind: string }[]>(join(ROOT, 'public/data/vocab.json')).map((c) => [c.id, c]));

  it('has a file for every level the app asks for, and the app asks for every file', () => {
    const files = readdirSync(VOICE).filter((f) => f.endsWith('.json')).map((f) => f.replace('.json', '')).sort();
    expect([...VOICE_LEVELS].sort()).toEqual(files);
  });

  for (const level of VOICE_LEVELS) {
    const f = json<VoiceFile>(join(VOICE, `${level}.json`));
    const clips = Object.entries(f.clips);
    const files = readdirSync(join(VOICE, level));

    it(`${level}: lists the clips that are there, and only those`, () => {
      expect(clips.length).toBeGreaterThan(0);
      expect(clips.map(([, [name]]) => `${name}.mp3`).sort()).toEqual([...files].sort());
    });

    it(`${level}: every clip belongs to a word card of the level`, () => {
      const lost = clips.map(([id]) => id).filter((id) => cards.get(id)?.level !== level || cards.get(id)?.kind === 'grammar');
      expect(lost).toEqual([]);
    });

    it(`${level}: every clip names a speaker, a licence Lexi may ship and its original`, () => {
      const may = /^(?:CC0(?: 1\.0)?|Public domain|CC BY(?:-SA)? \d\.\d(?: [a-z]{2})?)$/;
      const bad = clips.filter(([, [, who, under, file]]) => !f.speakers[who]?.trim() || !may.test(f.licences[under]?.[0] ?? '') || !/\.(?:ogg|oga|wav|flac|mp3)$/i.test(file));
      expect(bad).toEqual([]);
      for (const [name, url] of f.licences) expect(url, name).toMatch(name === 'Public domain' ? /^$/ : /^https:\/\/creativecommons\.org\//);
    });

    it(`${level}: CREDITS.txt, which ships beside them, credits every clip the same way`, () => {
      const lines = new Set(readFileSync(join(VOICE, 'CREDITS.txt'), 'utf8').split('\n').map((l) => l.split('\t')).filter((l) => l.length === 5).map((l) => [l[0], l[2], l[3]].join('\t')));
      const missing = clips.map(([, [name, who, under]]) => [`${level}/${name}.mp3`, f.speakers[who], f.licences[under][0]].join('\t')).filter((l) => !lines.has(l));
      expect(missing).toEqual([]);
    });

    it(`${level}: every clip is a small MP3 with a word in it`, () => {
      const odd = files.filter((name) => {
        const b = readFileSync(join(VOICE, level, name));
        // An MPEG layer III frame, and at most three seconds at 48 kbit/s. A clip with no word
        // in it is the margins alone (LEAD and TAIL in audio.ts), and those weigh 1,632 bytes.
        return !(b[0] === 0xff && (b[1] & 0xe6) === 0xe2) || b.length < 1_700 || b.length > 18_000;
      });
      expect(odd).toEqual([]);
    });
  }

  it('is named after what is said: the word, without its article or its notation', () => {
    expect(said('der Kuchen')).toBe('Kuchen');
    expect(said('der/die Verwandte')).toBe('Verwandte');
    expect(said('sich kümmern')).toBe('kümmern');
    expect(said('es gibt + A')).toBe('es gibt');
    expect(said('die Nachricht (SMS)')).toBe('Nachricht');
    // *Das* is a word here, not an article: nobody says *stimmt* for this card.
    expect(said('dass')).toBe('dass');
    expect(said('das')).toBe('das');
  });

  it('is offered where a word is met or has been answered, and asks in the ear trainer alone', () => {
    const users = (dir: string): string[] => readdirSync(dir).flatMap((n) => {
      const p = join(dir, n);
      if (statSync(p).isDirectory()) return users(p);
      return /\.tsx?$/.test(n) && !/\.test\.tsx?$/.test(n) && /from '[^']*\/(?:Hear|voice)\.tsx?'/.test(readFileSync(p, 'utf8')) ? [p.slice(ROOT.length + 1)] : [];
    });
    expect(users(join(ROOT, 'src')).sort()).toEqual([
      'src/components/Hear.tsx',
      'src/components/Reveal.tsx',      // the speaker's credit, in *Where this came from*
      'src/components/WordDetail.tsx',  // the entry
      'src/lib/offline.ts',             // the download
      'src/views/Feed.tsx',             // the feed
      'src/views/Hinhoeren.tsx',        // the ear trainer, where the sound is the question
      'src/views/Review.tsx',           // the card's back
    ]);
    // On the study card, only after the face that hides the answer.
    const review = readFileSync(join(ROOT, 'src/views/Review.tsx'), 'utf8');
    expect(review.match(/<HearButton/g)).toHaveLength(1);
    expect(review.indexOf('<HearButton')).toBeGreaterThan(review.indexOf('className="flip-face flip-back'));
  });
});
