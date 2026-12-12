// What the Mac app's desktop widgets show *(2026-12-11)*: a word an hour, and
// *der, die, das?* (docs/STORES.md, *macOS*).
//
// The deck is computed here, from the store and the scheduler the web already has,
// and the shell writes it to disk for the WidgetKit extension (`mac/Widget/`). So the
// widget is a door into the same app and never a second one (VISION, *The web is
// the product*): it reads this file and writes nothing to the learner's store.
//
// **The hours** are the feed's own order: the briefing's fresh picks first, saved
// words leading them, then everything unseen in scope, commonest first. Unseen words
// only, because review belongs to Üben. A due card's meaning on the desktop an hour
// before its review would be a free exposure FSRS never hears of. An hour that
// already has a word keeps it for as long as the word is unseen, so the word of the
// hour does not change under the learner because they saved something else.
//
// **The quiz never grades.** Whether a widget's answer may write FSRS is the open
// decision BACKLOG records for the gate, and until the owner rules, a widget asks and
// Üben keeps the score. Two kinds of noun are asked:
//  - **unseen nouns**, as a guess before the lesson. A failed guess followed by the
//    answer helps the word stick later (the pretesting effect), and it touches no
//    schedule, because the card is still new. None of them is a word the hours are
//    about to show with its article.
//  - **met nouns whose gender drill is not due within three days**. An unlogged
//    retrieval of a review the scheduler is about to make would make that review look
//    easier than the learner's memory is.
//
// **The due count** is the honest backlog number (`Briefing.dueTotal`), plus the
// moment each other scheduled card falls due over the next two days, so the widget's
// count stays true hour by hour with the app closed.
import { BY_ID, WORDS } from '../data/index.ts';
import { State } from '../srs.ts';
import { buildBriefing, cardOf, levels, savedWords, statusOf } from '../store.ts';
import type { CEFR, Word } from '../types.ts';
import { askableGender, gymId, pluralsOf } from '../views/drills.tsx';
import { byFrequency } from './freq.ts';

export const HOUR = 3_600_000;
/** How far ahead the hours are given. The shell refreshes the deck whenever the
 *  learner's state changes, so two days is the gap it covers with the app closed. */
export const HOURS = 48;
export const QUIZ_SIZE = 24;
export const DUE_HORIZON = 48 * HOUR;
/** A met noun is asked only when its gender drill is further off than this. */
export const QUIZ_CLEARANCE = 72 * HOUR;

export interface WidgetWord {
  id: string;
  /** The headword without its article. */
  de: string;
  article: 'der' | 'die' | 'das' | null;
  /** Every standard plural, as full „die …“ forms; null where the card states none. */
  plural: string | null;
  en: string;
  level: CEFR;
  ex: { de: string; en: string } | null;
  saved: boolean;
}

export interface WidgetQuizWord extends WidgetWord {
  /** The learner has met it. A noun they have not is a guess before the lesson. */
  met: boolean;
}

export interface WidgetHour { at: number; id: string }

export interface WidgetDeck {
  v: 1;
  made: number;
  hours: WidgetHour[];
  /** Every word `hours` names, once. */
  words: WidgetWord[];
  quiz: WidgetQuizWord[];
  /** Due now: `Briefing.dueTotal`. */
  dueNow: number;
  /** When each other scheduled card falls due, within `DUE_HORIZON`. Sorted. */
  dueAt: number[];
}

/** The start of the local hour `t` falls in. */
export function hourStart(t: number): number {
  const d = new Date(t);
  d.setMinutes(0, 0, 0);
  return d.getTime();
}

/** A word for each of the next `n` hours. An hour that already has a word keeps it
 *  while that word is still a candidate; the others take the next unused candidates
 *  in order, and go round again only when there are fewer candidates than hours.
 *  Pure, for the test. */
export function assignHours(candidates: readonly string[], keep: readonly WidgetHour[], now: number, n = HOURS): WidgetHour[] {
  if (!candidates.length) return [];
  const ok = new Set(candidates);
  const first = hourStart(now);
  const kept = new Map<number, string>();
  for (const k of keep) if (k.at >= first && ok.has(k.id)) kept.set(k.at, k.id);
  const used = new Set(kept.values());
  const out: WidgetHour[] = [];
  let next = 0;
  for (let i = 0; i < n; i++) {
    const at = first + i * HOUR;
    let id = kept.get(at);
    if (!id) {
      while (next < candidates.length && used.has(candidates[next])) next++;
      id = next < candidates.length ? candidates[next++] : candidates[i % candidates.length];
      used.add(id);
    }
    out.push({ at, id });
  }
  return out;
}

/** One card as the widget shows it. Pure. */
export function widgetRow(w: Word, saved: boolean): WidgetWord {
  const m = /^(der|die|das)\s+(.+)$/.exec(w.term);
  const article = m && w.gender === m[1] ? (m[1] as WidgetWord['article']) : null;
  const ex = w.ex[0];
  return {
    id: w.id,
    de: article && m ? m[2] : w.term,
    article,
    // A marker (*—*, *-*) is the card saying there is none: shown as nothing.
    plural: pluralsOf(w).join(' / ') || null,
    en: w.en,
    level: w.level,
    ex: ex ? { de: ex.de, en: ex.en } : null,
    saved,
  };
}

/** 32-bit FNV-1a: a day-stable order for the quiz, so it varies by day and stays put
 *  within one. */
function hash32(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h;
}

export interface DeckInput {
  now: number;
  /** Candidates for the hours, in the order to meet them: unseen words only. */
  order: readonly Word[];
  /** Met nouns clear of their gender drill (see the top of the file). */
  metNouns: readonly Word[];
  saved: ReadonlySet<string>;
  keep: readonly WidgetHour[];
  dueNow: number;
  /** Due times of the scheduled cards that are not due yet. Any order. */
  dueLater: readonly number[];
}

/** The deck from what the store says. Pure, for the test; `currentWidgetDeck` reads
 *  the store. */
export function buildWidgetDeck(i: DeckInput): WidgetDeck {
  const hours = assignHours(i.order.map((w) => w.id), i.keep, i.now);
  const byId = new Map(i.order.map((w) => [w.id, w]));
  const shown = new Set(hours.map((h) => h.id));
  const words = [...shown].map((id) => widgetRow(byId.get(id)!, i.saved.has(id)));

  const day = new Date(i.now).toDateString();
  const met = [...i.metNouns].sort((a, b) => hash32(day + a.id) - hash32(day + b.id));
  // Unseen nouns the hours are not about to show with their article.
  const fresh = i.order.filter((w) => !shown.has(w.id) && askableGender(w)).slice(0, QUIZ_SIZE);
  // Two met nouns to one guess, while both last.
  const quiz: WidgetQuizWord[] = [];
  let a = 0, b = 0;
  while (quiz.length < QUIZ_SIZE && (a < met.length || b < fresh.length)) {
    const takeMet = a < met.length && (b >= fresh.length || quiz.length % 3 !== 2);
    const w = takeMet ? met[a++] : fresh[b++];
    quiz.push({ ...widgetRow(w, i.saved.has(w.id)), met: takeMet });
  }

  const dueAt = i.dueLater.filter((t) => t > i.now && t - i.now <= DUE_HORIZON).sort((x, y) => x - y);
  return { v: 1, made: i.now, hours, words, quiz, dueNow: i.dueNow, dueAt };
}

/** The deck for the learner as the store has them now. `keep` is the hours the
 *  widget already holds (the shell reads them back from the last deck it wrote). */
export function currentWidgetDeck(keep: readonly WidgetHour[] = [], now = Date.now()): WidgetDeck {
  const lv = levels();
  const saved = new Set(savedWords());
  const briefing = buildBriefing();
  const inScope = (w: Word) => lv.has(w.level) || saved.has(w.id);

  // The feed's order, unseen words only (Feed.tsx, `feedOrder`), without its shuffle:
  // the hours already give a new word each hour, and a shuffle would reorder the
  // coming hours on every refresh.
  const seen = new Set<string>();
  const order: Word[] = [];
  for (const id of briefing.ids) {
    const w = BY_ID.get(id);
    if (!w || seen.has(id) || statusOf(id) !== 'new') continue;
    seen.add(id);
    order.push(w);
  }
  order.push(...WORDS.filter((w) => lv.has(w.level) && !seen.has(w.id) && statusOf(w.id) === 'new').sort(byFrequency));

  const metNouns: Word[] = [];
  const dueLater: number[] = [];
  for (const w of WORDS) {
    if (!inScope(w)) continue;
    const c = cardOf(w.id);
    if (!c || c.state === State.New) continue;
    const due = new Date(c.due).getTime();
    if (due > now) dueLater.push(due);
    if (!askableGender(w)) continue;
    const g = cardOf(gymId('gender', w));
    if (g && new Date(g.due).getTime() - now < QUIZ_CLEARANCE) continue;
    metNouns.push(w);
  }

  return buildWidgetDeck({ now, order, metNouns, saved, keep, dueNow: briefing.dueTotal, dueLater });
}
