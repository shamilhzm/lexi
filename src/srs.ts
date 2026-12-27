// Scheduler — FSRS via ts-fsrs (same engine Praxis uses; not hand-rolled).
// Thin wrapper so the rest of the app stays decoupled from the library shape.
import { fsrs, createEmptyCard, Rating, State, type Card, type Grade } from 'ts-fsrs';

export { Rating, State };
export type { Card, Grade };

let engine = fsrs();

/** Set the FSRS desired-retention target (0..1). Higher = more reviews, higher
 *  recall. Rebuilds the engine so all subsequent scheduling uses the new target. */
export function setRetention(request_retention: number) {
  engine = fsrs({ request_retention });
}

export function emptyCard(now: Date = new Date()): Card {
  return createEmptyCard(now);
}

// localStorage round-trips dates to ISO strings; revive them before use.
//
// A date that cannot be read is repaired: ts-fsrs throws on it, so the card could
// never be graded again and took the session down with it. A row whose numbers are
// not numbers holds no schedule to keep, and throws here: every caller skips it.
export function reviveCard(row: unknown): Card {
  const c = row as Card; // checked below; dates may still be strings, which `new Date` takes
  if (c.state && ![c.state, c.reps, c.stability, c.difficulty].every(Number.isFinite)) throw new Error('corrupt card');
  if (c.last_review) c.last_review = new Date(c.last_review);
  if (Number.isNaN(c.last_review?.getTime())) delete c.last_review;
  c.due = new Date(c.due);
  if (Number.isNaN(c.due.getTime())) c.due = new Date();
  if (c.state && !c.last_review) c.last_review = new Date(Math.min(Date.now(), c.due.getTime() - (c.scheduled_days || 0) * 86_400_000));
  return c as Card;
}

/** A card whose last review is later than `now` — graded while the device clock
 *  was set ahead, then the clock was corrected — makes ts-fsrs throw
 *  ("Invalid delta_t") once the gap passes a day. The interval preview runs in
 *  render, so one such card took the whole session down, and the grade button
 *  could never advance it. Reading it as reviewed *now* is the honest repair: the
 *  review happened, only its timestamp is wrong (2026-11-20). */
function sane(card: Card, now: Date): Card {
  const last = card.last_review ? new Date(card.last_review).getTime() : NaN;
  return Number.isFinite(last) && last > now.getTime() ? { ...card, last_review: new Date(now) } : card;
}

export function schedule(card: Card, rating: Grade, now: Date = new Date()): Card {
  return engine.next(sane(card, now), now, rating).card;
}

export function isDue(card: Card, now: number = Date.now()): boolean {
  return new Date(card.due).getTime() <= now;
}

/** FSRS's own predicted probability that this card is still recallable, 0..1.
 *
 *  Recorded on the review ledger *before* the grade is known, which is the only
 *  order in which a prediction means anything: it is a claim the scheduler made
 *  with no knowledge of the outcome, and calibration is the comparison of that
 *  claim against what happened. Recomputing it later from stored stability would
 *  silently re-date the claim to today's parameters.
 *
 *  `undefined` for a card FSRS has never seen — there is no prediction to make. */
export function retrievability(card: Card, now: Date = new Date()): number | undefined {
  if (card.state === State.New) return undefined;
  const r = engine.get_retrievability(sane(card, now), now, false);
  return Number.isFinite(r) ? r : undefined;
}

/** Reviews a card needs before its interval estimate is worth stating precisely. */
const CONFIDENT_REPS = 2;

/** Human label for when a grade will next surface the card (preview on buttons).
 *
 *  A learner on their second-ever review of a word they cannot yet spell was shown
 *  "18 days", which reads as a promise the app has no business making. The
 *  temptation is to cap it — and that would be a lie, so it isn't what this does.
 *
 *  The real defect is *false precision*. After one review FSRS is extrapolating
 *  from a single data point; the model genuinely does not know 18 days from 21, and
 *  printing a round number implies it does. So an early estimate is stated at the
 *  precision it actually has — "~3 weeks" — and becomes exact once the card has
 *  been answered enough times to mean it. Short intervals stay precise at every
 *  age: "10 min" is a real claim about the next few minutes, and it is also the
 *  one a learner most needs to trust. */
export function previewInterval(card: Card, rating: Grade): string {
  const now = new Date();
  const next = engine.next(sane(card, now), now, rating).card;
  const days = (new Date(next.due).getTime() - Date.now()) / 86_400_000;
  if (days < 1 / 24) return `${Math.max(1, Math.round(days * 1440))} min`;
  if (days < 1) return `${Math.round(days * 24)} hr`;

  if (card.reps < CONFIDENT_REPS && days >= 7) {
    if (days < 60) return `~${Math.round(days / 7)} weeks`;
    return `~${Math.round(days / 30)} months`;
  }

  if (days < 30) return `${Math.round(days)} ${Math.round(days) === 1 ? 'day' : 'days'}`;
  if (days < 365) return `${Math.round(days / 30)} mo`;
  return `${(days / 365).toFixed(1)} yr`;
}
