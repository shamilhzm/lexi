// The first session, from the welcome to the reason to come back (2026-12-26). Each of
// these was a way a newcomer was lost, found by driving the app as one.
import { describe, it, expect, beforeEach } from 'vitest';
import { readFileSync } from 'node:fs';
import { registerWords, BY_ID } from './data/index.ts';
import { primeFreq, ranksOrThrow } from './lib/freq.ts';
import {
  buildMixedSession, saveSession, interruptedFirstSession, secondShowingsAhead, withRetry,
  FIRST_SESSION, MAX_RETRIES,
} from './session.ts';
import { buildBriefing, firstRunIds, hasBegun, setLevels, setOnboarded, setPlacementLevel, toggleSaved } from './store.ts';
import { nextReturn } from './components/SessionRecap.tsx';
import { Rating } from './srs.ts';
import { ALL_LEVELS, type CEFR, type Target, type Word } from './types.ts';

const corpus: Word[] = JSON.parse(readFileSync('public/data/vocab.json', 'utf8'));
registerWords(corpus);
primeFreq(ranksOrThrow(JSON.parse(readFileSync('public/data/freq.json', 'utf8')), corpus));

const first = (): Target => ({ kind: 'custom', name: FIRST_SESSION, ids: firstRunIds(10) });

beforeEach(() => { localStorage.clear(); setLevels(new Set(ALL_LEVELS)); setPlacementLevel(null); });

describe('a first session cut short', () => {
  it('is offered again the same day, at the same card', () => {
    const items = buildMixedSession(first(), true);
    saveSession(first(), items, 3);
    expect(interruptedFirstSession()).toMatchObject({ name: FIRST_SESSION, ids: items.map((i) => i.word.id) });
  });
  it('is not invented when there is none, or when another session was left', () => {
    expect(interruptedFirstSession()).toBeNull();
    const items = buildMixedSession(first(), true);
    saveSession({ ...first(), name: 'Today’s session' }, items, 3);
    expect(interruptedFirstSession()).toBeNull();
  });
});

describe('the counter', () => {
  it('names the same end on every card of a first session that goes well', () => {
    let queue = buildMixedSession(first(), true);
    const met = new Set<string>();
    const totals: number[] = [];
    for (let i = 0; i < queue.length; i++) {
      const id = queue[i].srsId;
      totals.push(queue.length + secondShowingsAhead(queue, i, (s) => !met.has(s)));
      queue = withRetry(queue, i, Rating.Good, !met.has(id))?.items ?? queue;
      met.add(id);
    }
    expect(new Set(totals)).toEqual(new Set([20]));
    expect(queue).toHaveLength(20);
  });
  it('never promises more second showings than a session adds', () => {
    const ids = corpus.filter((w) => w.level === 'A1').slice(0, 24).map((w) => w.id);
    const queue = buildMixedSession({ kind: 'custom', name: 'x', ids }, true);
    expect(secondShowingsAhead(queue, 0, () => true)).toBe(MAX_RETRIES);
  });
});

describe('the welcome', () => {
  it('is for a stranger: a saved word is enough to retire it', () => {
    setOnboarded(false);
    expect(hasBegun()).toBe(false);
    toggleSaved(corpus[0].id);
    expect(hasBegun()).toBe(true);
  });
});

describe('after the placement test', () => {
  it.each(['A2', 'B1', 'B2', 'C1'] as CEFR[])('new words start at %s, not at A1', (level) => {
    setLevels(new Set(ALL_LEVELS.slice(0, ALL_LEVELS.indexOf(level) + 1)));
    setPlacementLevel(level);
    const levels = buildBriefing().ids.map((id) => BY_ID.get(id)!.level);
    expect(levels.length).toBeGreaterThan(0);
    expect(new Set(levels)).toEqual(new Set([level]));
  });
  it('and at A1 for a learner who has not been placed', () => {
    expect(new Set(buildBriefing().ids.map((id) => BY_ID.get(id)!.level))).toEqual(new Set(['A1']));
  });
});

describe('the reason to come back', () => {
  const saturday = new Date(2026, 11, 26, 13);
  it('names the day the words return when tomorrow is empty', () => {
    expect(nextReturn([0, 0, 10, 0, 0, 0, 0], saturday)).toEqual({ cards: 10, day: 'Monday' });
  });
  it('says nothing when nothing returns this week', () => {
    expect(nextReturn([0, 0, 0, 0, 0, 0, 0], saturday)).toBeNull();
  });
});
