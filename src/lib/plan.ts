// What a goal costs (2026-12-25). Pure: `views/Plan.tsx` draws it.
//
// A learner says a level and a date. This says what that is in new words a day, and in
// minutes a day month by month, because the honest shape of the work is that it grows:
// every word learned comes back, and by the last months the reviews are most of the
// day. An app that quotes the first week's minutes is quoting a price it will not keep.
//
// Every figure is counted or simulated, never assumed:
//   new words      the cards between the learner and the goal, over the study days left
//   reviews        REVIEW_LOAD, the app's own scheduler simulated (corpus/plan-load.ts)
//   minutes        `estimateMinutes`, the measure every other surface uses
//   the course     each unit's film, chapter, sheet, writing and test
//   class hours    the Goethe-Institut's own ranges, shown for scale
//
// **What it never says.** It plans words and hours. Whether somebody *is* C2 on the day
// is decided by how much German they heard, read, said and wrote, and by an examiner:
// Lexi has no way to know and does not claim to (VISION §3).
import { REVIEW_LOAD } from '../data/review-load.ts';
import { ALL_LEVELS, type CEFR } from '../types.ts';
import { daysBetween, newPerDay, studyDays, MAX_NEW } from './plan-store.ts';

/** Class hours to reach a level from zero, by the Goethe-Institut's estimate: teaching
 *  units of 45 minutes turned into hours (goethe.de, London FAQ, read 2026-12-25). C2 has
 *  no upper figure there, so it has none here. */
export const CLASS_HOURS: Record<CEFR, readonly [number, number | null]> = {
  A1: [60, 150], A2: [150, 260], B1: [260, 490], B2: [450, 600], C1: [600, 750], C2: [750, null],
};

/** Words of German to read a study day, by level: a page or two at the pace that level
 *  reads at, so it stays between ten and thirty minutes all the way up. */
export const READ_WORDS: Record<CEFR, number> = { A1: 150, A2: 300, B1: 600, B2: 1000, C1: 1800, C2: 3000 };
/** Words a minute, reading at one's level and tapping what is new. */
export const READ_WPM: Record<CEFR, number> = { A1: 35, A2: 50, B1: 65, B2: 80, C1: 95, C2: 110 };

/** Reviews a day for each daily new word, this many days in. */
export function reviewsPerNewWord(day: number): number {
  if (day <= 0) return 0;
  let [d0, v0] = [0, 0];
  for (const [d1, v1] of REVIEW_LOAD) {
    if (day <= d1) return v0 + ((v1 - v0) * (day - d0)) / (d1 - d0);
    [d0, v0] = [d1, v1];
  }
  return v0;
}

export interface PlanInput {
  today: string;
  goal: CEFR;
  by: string;
  /** Study days a week. */
  week: number;
  /** Words not yet met at each level from the learner's own to the goal. */
  unmet: Partial<Record<CEFR, number>>;
  /** Minutes of film, chapter, sheet, writing and test still ahead at each level. */
  course: Partial<Record<CEFR, number>>;
  hoeren: number;
  sprechen: number;
  /** Minutes for so many items: `estimateMinutes`, passed in so this stays pure. */
  minutesFor: (items: number) => number;
}
export interface Month {
  /** Days from today to the middle of the month. */
  day: number;
  level: CEFR;
  neu: number;
  wiederholen: number;
  kurs: number;
  lesen: number;
  /** Listening and speaking, outside Lexi. */
  draussen: number;
  total: number;
}
export interface PlanCost {
  days: number;
  studyDays: number;
  words: number;
  /** New words a study day the date asks for, before the ceiling. */
  asked: number;
  perDay: number;
  /** False when the date asks for more than MAX_NEW a day. */
  holds: boolean;
  /** The first date that would hold, when this one does not. */
  earliest: string | null;
  months: Month[];
  /** Where each level's words are all met, at this pace. */
  milestones: { level: CEFR; day: number; date: string; words: number }[];
  hours: number;
  first: number;
  peak: number;
}

export function addDays(day: string, n: number): string {
  return new Date(Date.parse(`${day}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);
}

export function planCost(i: PlanInput): PlanCost {
  const days = Math.max(0, daysBetween(i.today, i.by) + 1);
  const study = studyDays(i.today, i.by, i.week);
  const levels = ALL_LEVELS.filter((l) => ALL_LEVELS.indexOf(l) <= ALL_LEVELS.indexOf(i.goal) && (i.unmet[l] ?? 0) + (i.course[l] ?? 0) > 0);
  const words = levels.reduce((n, l) => n + (i.unmet[l] ?? 0), 0);
  const asked = study > 0 ? Math.ceil(words / study) : Infinity;
  const perDay = newPerDay(words, i.today, i.by, i.week);
  const holds = study > 0 && asked <= MAX_NEW;
  const needDays = Math.ceil(words / MAX_NEW / (i.week / 7));

  let sofar = 0;
  const milestones = levels.map((level) => {
    sofar += i.unmet[level] ?? 0;
    const day = perDay > 0 ? Math.ceil((sofar / perDay) * (7 / i.week)) : 0;
    return { level, day, date: addDays(i.today, day), words: i.unmet[level] ?? 0 };
  });
  const levelOn = (day: number) => milestones.find((m) => day <= m.day)?.level ?? i.goal;

  const n = Math.max(1, Math.round(days / 30.4));
  const len = days / n;
  const last = milestones[milestones.length - 1]?.day ?? 0;
  const months: Month[] = Array.from({ length: study > 0 ? n : 0 }, (_, k) => {
    const day = Math.round((k + 0.5) * len);
    const level = levelOn(day);
    const learning = day <= last;
    const neu = learning ? i.minutesFor(perDay) : 0;
    // Per study day: fewer study days a week bring fewer new words and the same reviews
    // onto fewer days, and the two cancel.
    const wiederholen = i.minutesFor(Math.round(perDay * reviewsPerNewWord(day)));
    const span = Math.max(1, (milestones.find((m) => m.level === level)?.day ?? days)
      - (milestones[levels.indexOf(level) - 1]?.day ?? 0));
    const kurs = learning ? Math.round((i.course[level] ?? 0) / Math.max(1, span * (i.week / 7))) : 0;
    const lesen = Math.round(READ_WORDS[level] / READ_WPM[level]);
    const draussen = i.hoeren + i.sprechen;
    return { day, level, neu, wiederholen, kurs, lesen, draussen, total: neu + wiederholen + kurs + lesen + draussen };
  });
  return {
    days, studyDays: study, words, asked, perDay, holds,
    earliest: holds ? null : addDays(i.today, needDays),
    months, milestones,
    hours: Math.round(months.reduce((t, m) => t + m.total, 0) * (study / Math.max(1, months.length)) / 60),
    first: months[0]?.total ?? 0,
    peak: months.reduce((t, m) => Math.max(t, m.total), 0),
  };
}

/** Where the learner's own pace lands: the day the goal's words are all met if they go on
 *  as they have since the plan began. Null in the first week, when one good evening would
 *  decide it. */
export function projected(o: { today: string; since: string; metThen: number; metNow: number; left: number }): string | null {
  const days = daysBetween(o.since, o.today);
  const learned = o.metNow - o.metThen;
  if (days < 7 || learned <= 0) return null;
  if (o.left <= 0) return o.today;
  const need = Math.ceil(o.left / (learned / days));
  return need > 3650 ? null : addDays(o.today, need);
}
