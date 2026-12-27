// The learner's plan, and the log of what they did (2026-12-25; VISION, *The plan*).
//
// The goal itself — a level and a date — is `lexi.goal.v1`, which Fortschritt has read
// since 2026-08. This key holds what turning it into a plan adds: when it began, how
// many words were met by then, how many days a week the learner studies, and the
// minutes a day they set aside for the two things Lexi cannot do for them.
//
// The log is separate from the plan and kept without one: words read a day, minutes
// listened and spoken. Reading is recorded by Lexi when a page is finished. Listening
// and speaking happen elsewhere, so the learner ticks them, and nothing checks.
//
// In the backup (SETTING_KEYS). Nothing here is a grade and nothing here writes FSRS;
// a plan changes how many new words a day the app will teach, never which card is due.
// On the boot path (store.ts reads the pace from it), so it stays small and imports
// nothing from the store.
import { useSyncExternalStore } from 'react';

export const PLAN_KEY = 'lexi.plan.v1';

/** What can be logged for a day: words read, minutes heard, minutes spoken. */
export type LogKind = 'lesen' | 'hoeren' | 'sprechen';
export type DayLog = Partial<Record<LogKind, number>>;

export interface PlanSettings {
  /** The day the plan began, YYYY-MM-DD, local. */
  since: string;
  /** Words met by then, so progress under the plan can be told from what came before. */
  met: number;
  /** Study days a week, 4 to 7. */
  week: number;
  /** Minutes a study day the learner sets aside outside Lexi. */
  hoeren: number;
  sprechen: number;
}
interface PlanState { on: PlanSettings | null; log: Record<string, DayLog> }

const listeners = new Set<() => void>();
let version = 0;
let cache: { raw: string | null; state: PlanState } | null = null;
const emit = () => { version++; for (const fn of listeners) fn(); };

const DAY_KEY = /^\d{4}-\d{2}-\d{2}$/;
const num = (v: unknown, lo: number, hi: number, or: number) =>
  (typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, Math.round(v))) : or);

function load(): PlanState {
  let raw: string | null = null;
  try { raw = localStorage.getItem(PLAN_KEY); } catch { /* private mode */ }
  if (cache && cache.raw === raw) return cache.state;
  let state: PlanState = { on: null, log: {} };
  try {
    const v = JSON.parse(raw || '{}') as Partial<PlanState>;
    const on = v.on && DAY_KEY.test(String(v.on.since)) ? {
      since: v.on.since, met: num(v.on.met, 0, 1e6, 0), week: num(v.on.week, 4, 7, 6),
      hoeren: num(v.on.hoeren, 0, 240, 30), sprechen: num(v.on.sprechen, 0, 240, 15),
    } : null;
    const log = v.log && typeof v.log === 'object' && !Array.isArray(v.log) ? v.log : {};
    state = { on, log };
  } catch { /* unreadable: no plan */ }
  cache = { raw, state };
  return state;
}
function save(s: PlanState) {
  try { localStorage.setItem(PLAN_KEY, JSON.stringify(s)); } catch { /* quota */ }
  cache = null;
  emit();
}

/** The local day as YYYY-MM-DD; `store.localDayKey` says why it is never the UTC date.
 *  Repeated here because the store imports this file. */
export function dayKey(d = new Date()): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/** Whole days from one day key to another. Both read as UTC, so a clock change never
 *  makes it a day short. */
export const daysBetween = (from: string, to: string) =>
  Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);

export function plan(): PlanSettings | null { return load().on; }
export function setPlan(on: PlanSettings | null): void { save({ ...load(), on }); }

/** Study days left until the date, at so many days a week. Today counts. */
export const studyDays = (from: string, to: string, week: number) =>
  Math.max(0, Math.round((daysBetween(from, to) + 1) * (week / 7)));

/** The most new words a day a plan will ask for. Past this the reviews of the first
 *  months crowd out everything else, so the plan says the date does not hold instead of
 *  pretending it does. */
export const MAX_NEW = 60;
export const MIN_NEW = 5;

/** New words a study day to have met every one of `left` words by `to`. */
export const newPerDay = (left: number, from: string, to: string, week: number) => {
  const d = studyDays(from, to, week);
  return d > 0 ? Math.min(MAX_NEW, Math.max(left > 0 ? MIN_NEW : 0, Math.ceil(left / d))) : 0;
};

export function dayLog(day = dayKey()): DayLog { return load().log[day] ?? {}; }

/** Add to today's log. */
export function logDay(kind: LogKind, amount: number, day = dayKey()): void {
  const s = load();
  const d = s.log[day] ?? {};
  save({ ...s, log: { ...s.log, [day]: { ...d, [kind]: Math.max(0, (d[kind] ?? 0) + Math.round(amount)) } } });
}
/** Set it outright: a tick for listening or speaking, which a second tap takes back. */
export function setDay(kind: LogKind, amount: number, day = dayKey()): void {
  const s = load();
  const d = { ...(s.log[day] ?? {}) };
  if (amount > 0) d[kind] = Math.round(amount); else delete d[kind];
  save({ ...s, log: { ...s.log, [day]: d } });
}
export function logTotal(kind: LogKind): number {
  return Object.values(load().log).reduce((n, d) => n + (d?.[kind] ?? 0), 0);
}

export function usePlan(): number {
  return useSyncExternalStore(
    (fn) => { listeners.add(fn); return () => { listeners.delete(fn); }; },
    () => version, () => version,
  );
}
